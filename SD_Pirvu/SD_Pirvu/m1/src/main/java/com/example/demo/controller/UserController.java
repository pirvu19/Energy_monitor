package com.example.demo.controller;


import com.example.demo.dto.userdto.UserDTO;
import com.example.demo.dto.userdto.UserViewDTO;
import com.example.demo.entity.User;
import com.example.demo.errorhandler.UserException;
import com.example.demo.service.JWTService;
import com.example.demo.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping(value = "/api/user")
@RequiredArgsConstructor
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    private JWTService jwtService;


    private final RestTemplate restTemplate;




    @RequestMapping(value = "/getAll", method = RequestMethod.GET)
    public ResponseEntity<?> displayAllUserView(){
        return new ResponseEntity<>(userService.findAllUserView(), HttpStatus.OK);
    }

    @RequestMapping(value = "/getUserById/{id}", method = RequestMethod.GET)
    public ResponseEntity<?> displayUserViewById(@PathVariable("id") @NonNull  Long id) throws UserException {
        return new ResponseEntity<>(userService.findUserViewById(id), HttpStatus.OK);
    }

    @RequestMapping(value = "/getUserByEmail/{email}", method = RequestMethod.GET)
    public ResponseEntity<?> displayUserViewByEmail(@PathVariable("email") String email) throws UserException {
        return new ResponseEntity<>(userService.findUserViewByEmail(email), HttpStatus.OK);
    }

    @RequestMapping(value = "/getUserByRoleName/{roleName}", method = RequestMethod.GET)
    public ResponseEntity<?> displayUserViewByRoleName(@PathVariable("roleName") String roleName) throws UserException {
        return new ResponseEntity<>(userService.findUserViewByRoleName(roleName), HttpStatus.OK);
    }

    @RequestMapping(method = RequestMethod.POST, consumes = MediaType.APPLICATION_JSON_VALUE, value = "/create")
    public ResponseEntity<?> processAddUserForm(@RequestBody(required = false) UserDTO userDTO) throws UserException {
        return new ResponseEntity<>(userService.createUser(userDTO), HttpStatus.OK);
    }

    @RequestMapping(method = RequestMethod.PUT, consumes = MediaType.APPLICATION_JSON_VALUE, value = "/update")
    public ResponseEntity<?> processUpdateUserForm(@RequestBody UserDTO userDTO) throws UserException {
        return new ResponseEntity<>(userService.updateUser(userDTO), HttpStatus.OK);
    }

    @RequestMapping(value="/{id}", method = RequestMethod.DELETE)
    public ResponseEntity<?> deleteUserByIdForm(@PathVariable("id") Long id) throws UserException {
        userService.deleteUser(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/")
    public String hello(Authentication authentication) {
        String email = authentication.getName();
        return "Hello" + email;
    }

    @PostMapping("/public/login")
    public String publicLogin(@RequestBody User user) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword())
        );
        if (auth.isAuthenticated()) {
            User found = userService.findUserByEmail(user.getEmail());
            return jwtService.generateToken(found.getEmail(), found.getRole().getName(), found.getId());
        } else {
            return "User is not authenticated";
        }
    }


    // Register public (prin gateway)
    @PostMapping("/public/register")
    public ResponseEntity<?> registerUser(@RequestBody UserDTO userDTO) throws UserException {
        return new ResponseEntity<>(userService.createUser(userDTO), HttpStatus.OK);
    }


    @PostMapping("/login")
    public String loginUser(@RequestBody User user) {
        System.out.println("=== LOGIN ATTEMPT ===");
        System.out.println("Email primit: " + user.getEmail());
        System.out.println("Parola primita: " + user.getPassword());

        try {
            Authentication auth = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword())
            );

            if (auth.isAuthenticated()) {
                // Cautam user-ul complet din baza de date
                User found = userService.findUserByEmail(user.getEmail());
                System.out.println("✅ Autentificare reusita pentru " + found.getEmail() + " (rol: " + found.getRole().getName() + ")");

                // Generam token cu email, rol si userId
                return jwtService.generateToken(found.getEmail(), found.getRole().getName(), found.getId());
            } else {
                System.out.println("❌ Autentificare esuata pentru " + user.getEmail());
                return "User is not authenticated";
            }

        } catch (Exception e) {
            System.out.println("❌ Eroare autentificare: " + e.getMessage());
            e.printStackTrace();
            return "Authentication failed: " + e.getMessage();
        }
    }
    @GetMapping("/debug")
    public ResponseEntity<String> debug(HttpServletRequest request) {
        System.out.println("🔥 PATH primit de USER-SERVICE: " + request.getRequestURI());
        return ResponseEntity.ok(request.getRequestURI());
    }


//    @GetMapping("/internal/getUserById/{id}")
//    public ResponseEntity<UserViewDTO> getUserByIdInternal(@PathVariable Long id) {
//        try {
//            UserViewDTO user = userService.findUserViewById(id);
//            return ResponseEntity.ok(user);
//        } catch (UserException e) {
//            return ResponseEntity.notFound().build();
//        }
//    }


}
