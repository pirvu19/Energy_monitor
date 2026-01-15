package com.example.monitoringservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class HourlyDTO {
    private String hour;
    private double energy;
}
