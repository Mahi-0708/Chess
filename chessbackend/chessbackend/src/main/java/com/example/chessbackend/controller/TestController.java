package com.example.chessbackend.controller;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/test")
    public String test() {
        return "Authenticated user: " +
                SecurityContextHolder.getContext()
                        .getAuthentication()
                        .getPrincipal();
    }
}
