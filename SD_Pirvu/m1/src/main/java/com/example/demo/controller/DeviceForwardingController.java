package com.example.demo.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api/user/devices")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class DeviceForwardingController {

    private final RestTemplate restTemplate;

//    private static final String DEVICE_SERVICE_BASE = "http://localhost:8082/api/device";
private static final String DEVICE_SERVICE_BASE = "http://device-service:8082/api/device";

    // GET all devices
    @GetMapping("/getAll")
    public ResponseEntity<?> getAllDevices() {
        ResponseEntity<String> response =
                restTemplate.getForEntity(DEVICE_SERVICE_BASE + "/getAll", String.class);
        return ResponseEntity.status(response.getStatusCode()).body(response.getBody());
    }

    // GET device by id
    @GetMapping("/getById/{id}")
    public ResponseEntity<?> getDeviceById(@PathVariable Long id) {
        ResponseEntity<String> response =
                restTemplate.getForEntity(DEVICE_SERVICE_BASE + "/getById/" + id, String.class);
        return ResponseEntity.status(response.getStatusCode()).body(response.getBody());
    }

    // POST create device
    @PostMapping("/create")
    public ResponseEntity<?> createDevice(@RequestBody String deviceJson, @RequestHeader("Authorization") String authHeader) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        // 🔑 Copiem tokenul JWT din cererea originala
        headers.set("Authorization", authHeader);

        HttpEntity<String> entity = new HttpEntity<>(deviceJson, headers);

        // 🧩 Trimitem cererea catre device-service (prin retea Docker)
        ResponseEntity<String> response =
                restTemplate.postForEntity(DEVICE_SERVICE_BASE + "/create", entity, String.class);

        return ResponseEntity.status(response.getStatusCode()).body(response.getBody());
    }


    // DELETE device
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteDevice(@PathVariable Long id) {
        restTemplate.delete(DEVICE_SERVICE_BASE + "/delete/" + id);
        return ResponseEntity.ok("Device deleted successfully");
    }

    @GetMapping("/getByUserId/{userId}")
    public ResponseEntity<?> getDevicesByUserId(@PathVariable Long userId) {
        ResponseEntity<String> response =
                restTemplate.getForEntity(DEVICE_SERVICE_BASE + "/getByUserId/" + userId, String.class);
        return ResponseEntity.status(response.getStatusCode()).body(response.getBody());
    }
}
