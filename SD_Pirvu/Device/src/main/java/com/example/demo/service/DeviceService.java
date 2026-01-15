package com.example.demo.service;

import com.example.demo.entity.Device;
import java.util.List;

public interface DeviceService {
    List<Device> getAll();
    Device getById(Long id);
    Device create(Device device);
    Device update(Long id, Device device);
    void delete(Long id);
    List<Device> getByUserId(Long userId);
}
