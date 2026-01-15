package com.example.monitoringservice.simulator;

import com.example.monitoringservice.client.DeviceClient;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

import jakarta.annotation.PostConstruct;
import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DeviceSimulator implements Runnable {

    private final RabbitTemplate rabbitTemplate;
    private final DeviceClient deviceClient;
    private final ObjectMapper mapper = new ObjectMapper();

    private volatile boolean running = true;

    @PostConstruct
    public void startSimulator() {
        Thread t = new Thread(this);
        t.setDaemon(true);
        t.start();
        System.out.println(" Device Simulator started !");
    }

    @Override
    public void run() {

        while (running) {
            try {
                var devices = deviceClient.getAllDevices();
                if (devices == null) {
                    System.out.println("⚠️ No devices found or service unavailable. Retrying in 5s...");
                    Thread.sleep(5000);
                    continue;
                }

                for (var d : devices) {

                    double value = generateRealisticConsumption(d.getMaxConsumption());
                    LocalDateTime ts = generateTimestampForToday();

                    // spre RabbitMQ

                    MeasurementDTO msg = new MeasurementDTO(
                            d.getId(),
                            value,
                            ts.toString());

                    String json = mapper.writeValueAsString(msg);

                    rabbitTemplate.convertAndSend("data_queue", json);

                    System.out.println("📤 Sent for device " + d.getId() + ": " + json);

                    Thread.sleep(300);
                }

                Thread.sleep(100_000);

            } catch (Exception e) {
                // e.printStackTrace();
                System.err.println("❌ Error in simulator: " + e.getMessage());
                try {
                    Thread.sleep(5000);
                } catch (InterruptedException ex) {
                    Thread.currentThread().interrupt();
                    break;
                }
            }
        }
    }

    // TIMESTAMP FIX PE AZI
    private LocalDateTime generateTimestampForToday() {
        LocalDateTime now = LocalDateTime.now();
        return now;
    }

    // Consum realist bazat pe MAX
    private double generateRealisticConsumption(double max) {
        int h = LocalDateTime.now().getHour();
        double target;

        // 23:00 - 08:00 -> 20%
        // 08:00 - 13:00 -> 50% - 70%
        // 13:00 - 19:00 -> 75% - 100%
        // 19:00 - 23:00 -> 50% - 70%

        if (h >= 23 || h < 8) {
            target = max * 0.2;
        } else if (h >= 8 && h < 13) {
            double pct = 0.50 + Math.random() * 0.20;
            target = max * pct;
        } else if (h >= 13 && h < 19) {
            double pct = 0.75 + Math.random() * 0.25;
            target = max * pct;
            // 19:00 - 23:00 -> 50% - 70%
        } else {
            double pct = 0.50 + Math.random() * 0.20;
            target = max * pct;
        }

        // ⚡ RANDOM SPIKE LOGIC (0.2% chance -> roughly once a day per device)
        // We send a value that is large enough to likely exceed the max consumption for
        // the hour
        if (Math.random() < 0.002) {
            System.out.println("⚡ GENERATING CONSUMPTION SPIKE!");
            // Return a value equal to max, so adding it to any existing consumption will
            // definitely exceed max
            return max;
        }

        return Math.round((target / 36.0) * 100.0) / 100.0;
    }

    public record MeasurementDTO(Long deviceId, double measurementValue, String timestamp) {
    }
}
