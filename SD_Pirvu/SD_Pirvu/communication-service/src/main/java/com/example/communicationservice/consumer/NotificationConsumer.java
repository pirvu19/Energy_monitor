package com.example.communicationservice.consumer;

import com.example.communicationservice.dto.NotificationDTO;
import com.example.communicationservice.model.Notification;
import com.example.communicationservice.repository.NotificationRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class NotificationConsumer {

    private final SimpMessagingTemplate messagingTemplate;
    private final NotificationRepository notificationRepository;
    private final ObjectMapper mapper = new ObjectMapper();

    @RabbitListener(queues = "notification_queue")
    public void receiveNotification(String message) {
        try {
            NotificationDTO dto = mapper.readValue(message, NotificationDTO.class);
            System.out.println("Received notification: " + dto);

            // SAVE TO DB
            Notification entity = new Notification();
            entity.setMessage(dto.getMessage());
            entity.setDeviceId(dto.getDeviceId());
            // parse timestamp if needed or set now()
            entity.setTimestamp(
                    dto.getTimestamp() != null ? LocalDateTime.parse(dto.getTimestamp()) : LocalDateTime.now());
            entity.setRead(false);

            notificationRepository.save(entity);

            // Forward to WebSocket
            messagingTemplate.convertAndSend("/topic/notifications", dto);

        } catch (Exception e) {
            System.err.println("Error processing notification: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
