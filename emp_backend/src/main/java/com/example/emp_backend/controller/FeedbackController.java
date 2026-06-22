package com.example.emp_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.emp_backend.model.Feedback;
import com.example.emp_backend.repository.FeedbackRepository;
import com.example.emp_backend.util.JwtUtil;


@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:3001")
public class FeedbackController {

    @Autowired
    private FeedbackRepository feedbackRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<String> submitFeedback(
            @RequestBody Feedback feedback,
            @RequestHeader("Authorization") String authHeader
    ) {
        String email = jwtUtil.getEmailFromToken(authHeader.substring(7));

        feedback.setUsername(email);

        feedbackRepository.save(feedback);
        return ResponseEntity.ok("Feedback submitted successfully");
    }
}
