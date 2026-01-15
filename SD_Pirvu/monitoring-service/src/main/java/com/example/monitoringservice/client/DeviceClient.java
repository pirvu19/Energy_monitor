package com.example.monitoringservice.client;

import lombok.Data;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class DeviceClient {

    private final RestTemplate rest = new RestTemplate();

    public DeviceDTO[] getAllDevices() {
        return rest.getForObject("http://device-service:8082/api/device/getAll", DeviceDTO[].class);
    }

    public DeviceDTO getDeviceById(Long id) {
        return rest.getForObject("http://device-service:8082/api/device/getById/" + id, DeviceDTO.class);
    }

    @Data
    public static class DeviceDTO {
        private Long id;
        private String name;
        private Double maxConsumption;
        private Long userId;
    }
}
