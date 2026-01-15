package com.example.monitoringservice.controller;

import com.example.monitoringservice.dto.HourlyDTO;
import com.example.monitoringservice.service.ConsumptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/consumption")
@RequiredArgsConstructor
public class ConsumptionController {

    private final ConsumptionService service;

    @GetMapping("/daily")
    public List<HourlyDTO> getDaily(
            @RequestParam String day,
            @RequestParam Long deviceId
    ) {
        return service.getDailyConsumptionForDevice(
                deviceId,
                LocalDate.parse(day)
        );
    }
}
