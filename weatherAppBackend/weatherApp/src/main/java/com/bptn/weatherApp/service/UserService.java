package com.bptn.weatherApp.service;

import static org.springframework.http.HttpHeaders.AUTHORIZATION;

import com.bptn.weatherApp.exception.domain.EmailExistException;
import com.bptn.weatherApp.exception.domain.EmailNotVerifiedException;
import com.bptn.weatherApp.exception.domain.UserNotFoundException;
import com.bptn.weatherApp.exception.domain.UsernameExistException;
import com.bptn.weatherApp.jpa.User;
import com.bptn.weatherApp.provider.ResourceProvider;
import com.bptn.weatherApp.repository.UserRepository;
import com.bptn.weatherApp.security.JwtService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.sql.Timestamp;
import java.time.Instant;
import java.time.LocalDateTime;
import java.util.Optional;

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

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    JwtService jwtService;

    @Autowired
    ResourceProvider provider;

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

    private static User isEmailVerified(User user) {

        if (user.getEmailVerified().equals(false)) {
            throw new EmailNotVerifiedException(String.format("Email requires verification, %s", user.getEmailId()));
        }

        return user;
    }

    private Authentication authenticate(String username, String password) {
        return this.authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(username, password));
    }

    public User authenticate(User user) {

        /* Spring Security Authentication. */
        this.authenticate(user.getUsername(), user.getPassword());

        /* Get User from the DB and make sure the email is verified. */
        return this.userRepository.findByUsername(user.getUsername())
                .map(UserService::isEmailVerified)
                .orElseThrow(() -> new UserNotFoundException(String.format("Username doesn't exist, %s", user.getUsername())));
    }

    public HttpHeaders generateJwtHeader(String username) {

        HttpHeaders headers = new HttpHeaders();

        headers.add(AUTHORIZATION, this.jwtService.generateJwtToken(username, this.provider.getJwtExpiration()));

        return headers;
    }

    public void sendResetPasswordEmail(String emailId) {

        Optional<User> opt = this.userRepository.findByEmailId(emailId);

        if (opt.isPresent()) {
            this.emailService.sendResetPasswordEmail(opt.get());
        } else {
            logger.debug("Email doesn't exist, {}", emailId);
        }
    }

    public void resetPassword(String password) {

        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        User user = this.userRepository.findByUsername(username)
                .orElseThrow(() -> new UserNotFoundException(String.format("Username doesn't exist, %s", username)));

        user.setPassword(this.passwordEncoder.encode(password));

        this.userRepository.save(user);
    }

}
