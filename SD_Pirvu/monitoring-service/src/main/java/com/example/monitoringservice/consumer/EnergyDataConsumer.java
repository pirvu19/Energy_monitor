package com.example.monitoringservice.consumer;

import com.example.monitoringservice.dto.MeasurementDTO;
import com.example.monitoringservice.service.ConsumptionService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

//Este consumatorul mesajelor din RabbitMQ, în microserviciul de monitoring.

@Component
@RequiredArgsConstructor
public class EnergyDataConsumer {

    private final ConsumptionService consumptionService;
    private final ObjectMapper mapper = new ObjectMapper();

    @RabbitListener(queues = "data_queue")
    public void receiveMessage(String message) throws Exception {

        MeasurementDTO dto = mapper.readValue(message, MeasurementDTO.class);

        System.out.println("📥 Received message: " + message);

        consumptionService.saveMeasurement(
                dto.getDeviceId(),
                dto.getMeasurementValue(),
                dto.getParsedTimestamp()
        );
    }
}

