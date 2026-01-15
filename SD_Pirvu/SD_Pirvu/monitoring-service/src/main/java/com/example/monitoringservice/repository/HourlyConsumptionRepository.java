package com.example.monitoringservice.repository;

import com.example.monitoringservice.entity.HourlyConsumption;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface HourlyConsumptionRepository extends JpaRepository<HourlyConsumption, Long> {

    Optional<HourlyConsumption> findByDeviceIdAndHour(Long deviceId, LocalDateTime hour);

    List<HourlyConsumption> findByDeviceIdAndHourBetween(
            Long deviceId,
            LocalDateTime start,
            LocalDateTime end
    );
}
