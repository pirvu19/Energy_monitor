package com.example.demo.controller;

import com.example.demo.entity.Device;
import com.example.demo.service.DeviceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/device")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class DeviceController {

    private final DeviceService deviceService;

    // GET /api/device/getAll
    @GetMapping("/getAll")
    public ResponseEntity<List<Device>> getAll() {
        // returneaza lista de device-uri
        return ResponseEntity.ok(deviceService.getAll());
    }

    // GET /api/device/getById/{id}
    @GetMapping("/getById/{id}")
    public ResponseEntity<Device> getById(@PathVariable Long id) {
        // returneaza device dupa id
        return ResponseEntity.ok(deviceService.getById(id));
    }

    // POST /api/device/create
    @PostMapping("/create")
    public ResponseEntity<Device> create(@RequestBody Device device) {
        // creeaza device, valideaza user-ul inainte
        return ResponseEntity.ok(deviceService.create(device));
    }

    // PUT /api/device/update/{id}
    @PutMapping("/update/{id}")
    public ResponseEntity<Device> update(@PathVariable Long id, @RequestBody Device device) {
        // update device
        return ResponseEntity.ok(deviceService.update(id, device));
    }

    // DELETE /api/device/delete/{id}
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        // sterge device
        deviceService.delete(id);
        return ResponseEntity.ok().build();
    }

    // GET /api/device/user/{userId}
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Device>> getByUser(@PathVariable Long userId) {
        // toate device-urile unui user
        return ResponseEntity.ok(deviceService.getByUserId(userId));
    }
    @GetMapping("/getByUserId/{userId}")
    public ResponseEntity<List<Device>> getByUserId(@PathVariable Long userId) {
        List<Device> devices = deviceService.getByUserId(userId);
        return ResponseEntity.ok(devices);
    }
    // GET /api/device/myDevices
    @GetMapping("/myDevices")
    public ResponseEntity<List<Device>> getMyDevices(@RequestHeader("userId") Long userId) {
        // returneaza toate device-urile asociate utilizatorului
        return ResponseEntity.ok(deviceService.getByUserId(userId));
    }


}
