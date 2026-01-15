package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "devices")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @Builder
public class Device {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // nume dispozitiv
    @Column(nullable = false, length = 100)
    private String name;

    // consum maxim
    @Column(name = "max_consumption", nullable = false)
    private Double maxConsumption;

    // referinta spre user (din microserviciul user)
    @Column(name = "user_id", nullable = false)
    private Long userId;
}
