package com.bptn.weatherApp.service;

import static org.springframework.http.HttpHeaders.AUTHORIZATION;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.bptn.weatherApp.exception.domain.EmailNotVerifiedException;
import com.bptn.weatherApp.exception.domain.UserNotFoundException;
import com.bptn.weatherApp.jpa.User;
import com.bptn.weatherApp.provider.ResourceProvider;
import com.bptn.weatherApp.repository.UserRepository;
import com.bptn.weatherApp.security.JwtService;

@Service
public class UserService {

	final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	UserRepository userRepository;

	@Autowired
	AuthenticationManager authenticationManager;

	@Autowired
	JwtService jwtService;

	@Autowired
	ResourceProvider provider;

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

}
