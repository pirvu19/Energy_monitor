package com.example.demo.producer;

import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DeviceProducer {

    private final RabbitTemplate rabbitTemplate;

    // numele cozii TREBUIE să fie identic cu cel din monitoring-service
    private static final String QUEUE_NAME = "data_queue";

    public void sendMeasurement(Long deviceId, double measurementValue) {
        String timestamp = LocalDateTime.now().toString();

        String message = String.format(
                "{\"deviceId\": %d, \"measurementValue\": %.2f, \"timestamp\": \"%s\"}",
                deviceId, measurementValue, timestamp
        );

        rabbitTemplate.convertAndSend(QUEUE_NAME, message);
        System.out.println("📤 Sent message to RabbitMQ: " + message);
    }
}
