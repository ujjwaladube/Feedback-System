package com.example.emp_backend.controller;

import com.example.emp_backend.model.User;
import com.example.emp_backend.service.AuthService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") 
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public Map<String, String> register(@RequestBody User user) {
        User savedUser = authService.register(user);
        return Map.of(
                "message", "Registration successful",
                "email", savedUser.getEmail()
        );
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> data) {
        String email = data.get("email").trim().toLowerCase();
        String password = data.get("password");

        String token = authService.login(email, password);
        String name = authService.getUserName(email);

        return Map.of(
                "token", token,
                "name", name
        );
    }
}
