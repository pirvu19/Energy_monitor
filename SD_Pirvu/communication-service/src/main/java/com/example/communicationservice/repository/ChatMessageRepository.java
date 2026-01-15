package com.example.communicationservice.repository;

import com.example.communicationservice.model.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    // Find messages where the user is either sender or recipient
    // This fetches the entire conversation history for a specific user (with
    // Admin/System)
    List<ChatMessage> findBySenderIdOrRecipientIdOrderByTimestampAsc(String senderId, String recipientId);
}
