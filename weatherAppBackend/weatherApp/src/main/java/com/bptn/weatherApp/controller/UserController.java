package com.bptn.weatherApp.controller;

import com.bptn.weatherApp.jpa.User;
import com.bptn.weatherApp.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(exposedHeaders = "Authorization")
@RestController
@RequestMapping("/user")
public class UserController {

    private static final Logger logger =
            LoggerFactory.getLogger(UserController.class);

    @Autowired
    private UserService userService;;

    @PostMapping("/signup")
    public User signup(@RequestBody User user) {

        logger.debug("Signing up user: {}", user.getUsername());

        return userService.signup(user);
    }
    @GetMapping("/verify/email")
    public void verifyEmail() {

        logger.debug("Verifying email");

        userService.verifyEmail();
    }
}

