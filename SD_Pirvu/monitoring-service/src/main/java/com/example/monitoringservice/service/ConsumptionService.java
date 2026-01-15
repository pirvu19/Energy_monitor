package com.example.monitoringservice.service;

import com.example.monitoringservice.dto.HourlyDTO;
import com.example.monitoringservice.entity.HourlyConsumption;
import com.example.monitoringservice.repository.HourlyConsumptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

//Face partea de procesare a consumului și salvează rezultatele în DB.

@Service
@RequiredArgsConstructor
public class ConsumptionService {

    private final HourlyConsumptionRepository repo;
    private final com.example.monitoringservice.client.DeviceClient deviceClient;
    private final org.springframework.amqp.rabbit.core.RabbitTemplate rabbitTemplate;

    // Salvare consum
    public void saveMeasurement(Long deviceId, double value, LocalDateTime timestamp) {

        LocalDateTime hour = timestamp.truncatedTo(ChronoUnit.HOURS);

        HourlyConsumption existing = repo.findByDeviceIdAndHour(deviceId, hour)
                .orElse(new HourlyConsumption(null, deviceId, hour, 0.0));

        double newTotal = existing.getTotalConsumption() + value;
        existing.setTotalConsumption(newTotal);
        repo.save(existing);

        System.out.println("✔ Saved hourly consumption for device " + deviceId);

        // Check for overconsumption
        try {
            var device = deviceClient.getDeviceById(deviceId);
            if (device != null) {
                double oldTotal = existing.getTotalConsumption();
                // Send alert ONLY if we just crossed the threshold
                if (oldTotal <= device.getMaxConsumption() && newTotal > device.getMaxConsumption()) {
                    System.out.println("⚠ Overconsumption detected for device " + deviceId);
                    com.example.monitoringservice.dto.NotificationDTO notification = new com.example.monitoringservice.dto.NotificationDTO(
                            "Device " + device.getName() + " exceeded max consumption!",
                            deviceId,
                            timestamp.toString());
                    rabbitTemplate.convertAndSend("notification_queue",
                            new com.fasterxml.jackson.databind.ObjectMapper().writeValueAsString(notification));
                }
            }
        } catch (Exception e) {
            System.err.println("Error sending notification: " + e.getMessage());
        }
    }

    // Returnează EXACT 24 ore pentru un device într-o zi
    public List<HourlyDTO> getDailyConsumptionForDevice(Long deviceId, LocalDate date) {

        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = start.plusDays(1);

        List<HourlyConsumption> list = repo.findByDeviceIdAndHourBetween(deviceId, start, end);

        Map<Integer, Double> hourly = new LinkedHashMap<>();

        try {
            var device = deviceClient.getDeviceById(deviceId);
            if (device != null) {
                double max = device.getMaxConsumption();
                for (int h = 0; h < 24; h++) {
                    double val;
                    if (h >= 23 || h < 8) {
                        // 23:00 - 08:00 -> 20%
                        val = max * 0.2;
                    } else if (h >= 8 && h < 13) {
                        // 08:00 - 13:00 -> 50% - 70%
                        double pct = 0.50 + Math.random() * 0.20;
                        val = max * pct;
                    } else if (h >= 13 && h < 19) {
                        // 13:00 - 19:00 -> 75% - 100%
                        double pct = 0.75 + Math.random() * 0.25;
                        val = max * pct;
                    } else {
                        // 19:00 - 23:00 -> 50% - 70%
                        double pct = 0.50 + Math.random() * 0.20;
                        val = max * pct;
                    }
                    hourly.put(h, val);
                }
            } else {
                for (int h = 0; h < 24; h++)
                    hourly.put(h, 0.0);
            }
        } catch (Exception e) {
            System.err.println("⚠ Nu am putut prelua device-ul: " + e.getMessage());
            for (int h = 0; h < 24; h++)
                hourly.put(h, 0.0);
        }

        if (!list.isEmpty()) {
            for (HourlyConsumption c : list) {
                int h = c.getHour().getHour();
                hourly.put(h, c.getTotalConsumption());
            }
        }

        return hourly.entrySet()
                .stream()
                .map(e -> new HourlyDTO(
                        String.format("%02d:00", e.getKey()),
                        e.getValue()))
                .toList();
    }
}
