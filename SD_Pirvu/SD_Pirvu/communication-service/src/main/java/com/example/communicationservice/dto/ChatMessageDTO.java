package com.example.communicationservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ChatMessageDTO {
    private String sender;
    private String content;
    private String timestamp;
    private String senderId;
    private String recipientId;
    private String role; // CLIENT or ADMIN
}
