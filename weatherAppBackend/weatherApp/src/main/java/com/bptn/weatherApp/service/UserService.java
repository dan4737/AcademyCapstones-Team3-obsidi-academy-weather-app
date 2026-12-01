package com.bptn.weatherApp.service;

import com.bptn.weatherApp.exception.domain.EmailExistException;
import com.bptn.weatherApp.exception.domain.UserNotFoundException;
import com.bptn.weatherApp.exception.domain.UsernameExistException;
import com.bptn.weatherApp.jpa.User;
import com.bptn.weatherApp.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.time.Instant;
import java.time.LocalDateTime;

@Service
public class UserService {
    private static final Logger logger =
            LoggerFactory.getLogger(UserService.class);

    @Autowired
    EmailService emailService;

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    public void validateUsernameAndEmail(String username, String emailId) {

        if (userRepository.findByUsername(username).isPresent()) {
            throw new UsernameExistException(
                    "Username already exists in the system."
            );
        }

        if (userRepository.findByEmailId(emailId).isPresent()) {
            throw new EmailExistException(
                    "Email already exists in the system."
            );
        }
    }

    public User signup(User user) {

        user.setUsername(user.getUsername().toLowerCase());

        user.setEmailId(user.getEmailId().toLowerCase());

        validateUsernameAndEmail(user.getUsername(), user.getEmailId());

        user.setEmailVerified(false);

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        user.setCreatedOn(LocalDateTime.now());

        userRepository.save(user);

        emailService.sendVerificationEmail(user);

        return user;
    }


    public void verifyEmail() {

        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new UserNotFoundException(
                        "User not found with username: " + username
                ));

        user.setEmailVerified(true);

        userRepository.save(user);
    }

}
