package com.example.demo.service;

import com.example.demo.dto.UserViewDTO;
import com.example.demo.entity.Device;
import com.example.demo.repository.DeviceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import com.example.demo.producer.DeviceProducer;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DeviceServiceImpl implements DeviceService {

    private final DeviceRepository deviceRepository;
    private final RestTemplate restTemplate;
    private final DeviceProducer deviceProducer;

    // endpoint-ul din user-service (rulat pe 8081)
    private static final String USER_SERVICE_BASE = "http://user-service:8081/api/user";

    @Override
    public List<Device> getAll() {
        // returneaza toate device-urile
        return deviceRepository.findAll();
    }

    @Override
    public Device getById(Long id) {
        // cauta dupa id sau arunca exceptie
        return deviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found: " + id));
    }

    // @Override
    // public Device create(Device device) {
    // // validam ca user-ul exista in user-service
    //// ensureUserExists(device.getUserId());
    // // salvam device-ul
    // return deviceRepository.save(device);
    // }

    @Override
    public Device create(Device device) {
        Device saved = deviceRepository.save(device);

        double randomMeasurement = Math.random() * saved.getMaxConsumption();
        deviceProducer.sendMeasurement(saved.getId(), randomMeasurement);

        return saved;
    }

    @Override
    public Device update(Long id, Device incoming) {
        Device d = getById(id);
        // daca s-a schimbat userId, validam din nou existenta
        // if (!d.getUserId().equals(incoming.getUserId())) {
        // ensureUserExists(incoming.getUserId());
        // }
        // actualizam campuri
        d.setName(incoming.getName());
        d.setMaxConsumption(incoming.getMaxConsumption());
        d.setUserId(incoming.getUserId());
        return deviceRepository.save(d);
    }

    @Override
    public void delete(Long id) {
        deviceRepository.deleteById(id);
    }

    @Override
    public List<Device> getByUserId(Long userId) {
        return deviceRepository.findByUserId(userId);
    }

    // apel REST catre user-service pentru a verifica existenta user-ului
    // private void ensureUserExists(Long userId) {
    // try {
    // ResponseEntity<UserViewDTO> resp =
    // restTemplate.getForEntity(USER_SERVICE_BASE + "/internal/getUserById/" +
    // userId, UserViewDTO.class);
    // if (!resp.getStatusCode().is2xxSuccessful() || resp.getBody() == null) {
    // throw new RuntimeException("User not found with id: " + userId);
    // }
    // } catch (HttpClientErrorException e) {
    // throw new RuntimeException("User not found with id: " + userId);
    // }
    // }

}
