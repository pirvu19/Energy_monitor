package com.example.demo.service;

import com.example.demo.builder.userbuilder.UserBuilder;
import com.example.demo.builder.userbuilder.UserViewBuilder;
import com.example.demo.dto.userdto.UserDTO;
import com.example.demo.dto.userdto.UserViewDTO;
import com.example.demo.entity.Role;
import com.example.demo.entity.User;
import com.example.demo.errorhandler.UserException;
import com.example.demo.repository.RoleRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.validator.UserFieldValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder; // vine din PasswordConfig

    // gaseste toti utilizatorii
    public List<UserViewDTO> findAllUserView() {
        return userRepository.findAll().stream()
                .map(UserViewBuilder::generateDTOFromEntity)
                .collect(Collectors.toList());
    }

    // gaseste un utilizator dupa id
    public UserViewDTO findUserViewById(Long id) throws UserException {
        Optional<User> user = userRepository.findById(id);
        if (user.isEmpty()) {
            throw new UserException("User not found with id field: " + id);
        }
        return UserViewBuilder.generateDTOFromEntity(user.get());
    }

    // gaseste un utilizator dupa email
    public UserViewDTO findUserViewByEmail(String email) throws UserException {
        Optional<User> user = userRepository.findUserByEmail(email);
        if (user.isEmpty()) {
            throw new UserException("User not found with email field: " + email);
        }
        return UserViewBuilder.generateDTOFromEntity(user.get());
    }

    // creeaza un utilizator nou
    @Transactional
    public Long createUser(UserDTO userDTO) throws UserException {
        // validam campurile
        List<String> errors = UserFieldValidator.validateInsertOrUpdate(userDTO);

        // criptam parola inainte de salvare
        userDTO.setPassword(passwordEncoder.encode(userDTO.getPassword()));

        if (!errors.isEmpty()) {
            throw new UserException(StringUtils.collectionToDelimitedString(errors, "\n"));
        }

        // verificam rolul
        Optional<Role> role = roleRepository.findRoleByName(userDTO.getRoleName().toUpperCase());
        if (role.isEmpty()) {
            throw new UserException("Role not found with name field: " + userDTO.getRoleName().toUpperCase());
        }

        // verificam daca exista deja user cu acelasi email
        Optional<User> existingUser = userRepository.findUserByEmail(userDTO.getEmail());
        if (existingUser.isPresent()) {
            throw new UserException("User record does not permit duplicates for email field: " + userDTO.getEmail());
        }

        // construim entitatea si salvam
        User userSave = UserBuilder.generateEntityFromDTO(userDTO, role.get());
        return userRepository.save(userSave).getId();
    }

    // update utilizator existent
    public Long updateUser(UserDTO userDTO) throws UserException {
        // validare campuri
        List<String> errors = UserFieldValidator.validateInsertOrUpdate(userDTO);
        if (!errors.isEmpty()) {
            throw new UserException(StringUtils.collectionToDelimitedString(errors, "\n"));
        }

        // verificam daca rolul exista
        Optional<Role> role = roleRepository.findRoleByName(userDTO.getRoleName().toUpperCase());
        if (role.isEmpty()) {
            throw new UserException("Role not found with name field: " + userDTO.getRoleName().toUpperCase());
        }

        // verificam daca userul exista
        Optional<User> user = userRepository.findById(userDTO.getId());
        if (user.isEmpty()) {
            throw new UserException("User not found with id field: " + userDTO.getId());
        }

        // verificam duplicarea emailului
        if (!user.get().getEmail().equals(userDTO.getEmail())) {
            Optional<User> verifyDuplicated = userRepository.findUserByEmail(userDTO.getEmail());
            if (verifyDuplicated.isPresent()) {
                throw new UserException(
                        "User record does not permit duplicates for email field: " + userDTO.getEmail());
            }
        }

        // actualizam campurile
        user.get().setName(userDTO.getName());
        user.get().setEmail(userDTO.getEmail());
        user.get().setPassword(passwordEncoder.encode(userDTO.getPassword())); // criptam parola
        user.get().setRole(role.get());

        return userRepository.save(user.get()).getId();
    }

    // sterge utilizator dupa id
    public void deleteUser(Long id) throws UserException {
        Optional<User> user = userRepository.findById(id);
        if (user.isEmpty()) {
            throw new UserException("User not found with id field: " + id);
        }
        userRepository.deleteById(id);
    }

    // gaseste utilizatori dupa numele rolului
    public List<UserViewDTO> findUserViewByRoleName(String roleName) throws UserException {
        List<User> userList = userRepository.findUserByRoleName(roleName);
        if (userList.isEmpty()) {
            throw new UserException("User not found with role name field: " + roleName);
        }
        return userList.stream()
                .map(UserViewBuilder::generateDTOFromEntity)
                .collect(Collectors.toList());
    }

    // gaseste user dupa email simplu
    public User findUserByEmail(String userEmail) {
        return userRepository.findUserByEmail(userEmail).orElse(null);
    }

    // verifica existenta unui user dupa id
    public boolean existsById(Long id) {
        return userRepository.existsById(id);
    }
}
