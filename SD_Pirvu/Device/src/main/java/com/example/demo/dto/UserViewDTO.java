package com.example.demo.dto;

import lombok.Data;

// DTO minim ca sa validam existenta user-ului
@Data
public class UserViewDTO {
    private Long id;
    private String name;
    private String email;
    private String roleName;
}
