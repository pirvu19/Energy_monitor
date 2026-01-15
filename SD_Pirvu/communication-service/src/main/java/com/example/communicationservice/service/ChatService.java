package com.example.communicationservice.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class ChatService {

    private final Map<String, String> rules = new HashMap<>();

    public ChatService() {
        // Initialize rules
        rules.put("hello", "Hello! How can I help you today?");
        rules.put("hi", "Hi there! Need any assistance?");
        rules.put("help", "I can help you with energy monitoring. Ask me about 'hours', 'contact', or 'alerts'.");
        rules.put("hours", "Our support team is available 24/7.");
        rules.put("contact", "You can contact us at support@energy-monitor.com.");
        rules.put("alerts", "You will receive alerts when your device exceeds the maximum hourly consumption.");
        rules.put("bye", "Goodbye! Have a great day!");
        rules.put("thank you", "You're welcome!");
        rules.put("thanks", "No problem!");
        rules.put("price", "The energy price depends on your local provider.");
    }

    public String processMessage(String message) {
        String lowerCaseMessage = message.toLowerCase();
        for (Map.Entry<String, String> entry : rules.entrySet()) {
            if (lowerCaseMessage.contains(entry.getKey())) {
                return entry.getValue();
            }
        }
        return "I'm sorry, I didn't understand that. I'm a simple rule-based bot.";
    }
}
