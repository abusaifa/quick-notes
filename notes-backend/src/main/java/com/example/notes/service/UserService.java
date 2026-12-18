package com.example.notes.service;

import com.example.notes.entity.User;

public interface UserService {
    User register(User user);
    User login(String email, String rawPassword);
    User getUserById(int id);
}
