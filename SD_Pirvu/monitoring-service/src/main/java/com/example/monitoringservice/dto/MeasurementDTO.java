package com.example.monitoringservice.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class MeasurementDTO {

    private Long deviceId;
    private double measurementValue;
    private String timestamp;

    public LocalDateTime getParsedTimestamp() {
        return LocalDateTime.parse(timestamp);
    }
}
