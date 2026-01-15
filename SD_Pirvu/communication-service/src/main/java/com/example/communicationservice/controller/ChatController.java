package com.example.communicationservice.controller;

import com.example.communicationservice.dto.ChatMessageDTO;
import com.example.communicationservice.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.time.LocalDateTime;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;
    private final SimpMessagingTemplate messagingTemplate;
    private final com.example.communicationservice.repository.ChatMessageRepository chatMessageRepository;

    @MessageMapping("/chat")
    public void processMessage(ChatMessageDTO message) {
        // Client sending message
        message.setTimestamp(LocalDateTime.now().toString());

        // Save User Message
        saveMessage(message, "CLIENT");

        // 1. Try Rule-based Bot
        String botResponse = chatService.processMessage(message.getContent());

        if (!botResponse.startsWith("I'm sorry")) {
            // Rule matched -> Reply to User
            ChatMessageDTO reply = new ChatMessageDTO(
                    "System",
                    botResponse,
                    LocalDateTime.now().toString(),
                    "System",
                    message.getSenderId(),
                    "SYSTEM");
            saveMessage(reply, "SYSTEM");
            messagingTemplate.convertAndSend("/topic/user/" + message.getSenderId(), reply);
        } else {
            // No rule -> Forward to Admin
            // Also echo back to user so they know it was sent
            ChatMessageDTO echo = new ChatMessageDTO(
                    message.getSender(),
                    message.getContent(),
                    LocalDateTime.now().toString(),
                    message.getSenderId(),
                    "Admin",
                    "CLIENT");
            // Send to Admin Topic
            messagingTemplate.convertAndSend("/topic/admin", echo);

            // Send "Waiting for agent" to User
            ChatMessageDTO wait = new ChatMessageDTO(
                    "System",
                    "No automated answer found. Forwarding to an agent...",
                    LocalDateTime.now().toString(),
                    "System",
                    message.getSenderId(),
                    "SYSTEM");
            saveMessage(wait, "SYSTEM");
            messagingTemplate.convertAndSend("/topic/user/" + message.getSenderId(), wait);
        }
    }

    @MessageMapping("/chat/admin")
    public void processAdminMessage(ChatMessageDTO message) {
        // Admin replying to specific user
        message.setTimestamp(LocalDateTime.now().toString());
        message.setRole("ADMIN");

        saveMessage(message, "ADMIN");

        // Send to specific user
        messagingTemplate.convertAndSend("/topic/user/" + message.getRecipientId(), message);

        // Also send back to admin (echo) so they see their own message
        messagingTemplate.convertAndSend("/topic/admin", message);
    }

    @org.springframework.web.bind.annotation.GetMapping("/chat/history/{userId}")
    @org.springframework.web.bind.annotation.ResponseBody
    public java.util.List<ChatMessageDTO> getChatHistory(
            @org.springframework.web.bind.annotation.PathVariable String userId) {
        return chatMessageRepository.findBySenderIdOrRecipientIdOrderByTimestampAsc(userId, userId)
                .stream()
                .map(msg -> new ChatMessageDTO(
                        msg.getSenderName(),
                        msg.getContent(),
                        msg.getTimestamp(),
                        msg.getSenderId(),
                        msg.getRecipientId(),
                        msg.getRole()))
                .collect(java.util.stream.Collectors.toList());
    }

    // Endpoint for Admin to get all messages (to rebuild active chats)
    @org.springframework.web.bind.annotation.GetMapping("/chat/all")
    @org.springframework.web.bind.annotation.ResponseBody
    public java.util.List<ChatMessageDTO> getAllMessages() {
        return chatMessageRepository.findAll()
                .stream()
                .map(msg -> new ChatMessageDTO(
                        msg.getSenderName(),
                        msg.getContent(),
                        msg.getTimestamp(),
                        msg.getSenderId(),
                        msg.getRecipientId(),
                        msg.getRole()))
                .collect(java.util.stream.Collectors.toList());
    }

    private void saveMessage(ChatMessageDTO dto, String role) {
        com.example.communicationservice.model.ChatMessage entity = new com.example.communicationservice.model.ChatMessage();
        entity.setSenderId(dto.getSenderId());
        entity.setRecipientId(dto.getRecipientId());
        entity.setSenderName(dto.getSender());
        entity.setContent(dto.getContent());
        entity.setTimestamp(dto.getTimestamp());
        entity.setRole(role);
        entity.setRead(false);
        chatMessageRepository.save(entity);
    }
}
