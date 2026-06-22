package com.example.emp_backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "emp_feedback")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;

    private int rating;

    @Column(length = 1000)
    private String message;


    public Feedback() {
    }

    public Feedback(String username, int rating, String message) {
        this.username = username;
        this.rating = rating;
        this.message = message;
    }

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public int getRating() {
        return rating;
    }

    public void setRating(int rating) {
        this.rating = rating;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
