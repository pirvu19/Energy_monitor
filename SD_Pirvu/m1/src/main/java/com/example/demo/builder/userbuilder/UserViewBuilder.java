package com.example.demo.builder.userbuilder;

import com.example.demo.dto.userdto.UserViewDTO;
import com.example.demo.entity.User;

public class UserViewBuilder {

    public static UserViewDTO generateDTOFromEntity(User user) {
        if (user == null) return null;

        return UserViewDTO.builder()
                .id(user.getId())                   // ✅ corect: literă mică
                .name(user.getName())
                .email(user.getEmail())
                .roleName(user.getRole().getName()) // ✅ trimitem numele rolului
                .build();
    }
}
