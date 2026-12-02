package com.bptn.weatherApp;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.math.BigDecimal;

import com.bptn.weatherApp.jpa.City;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import com.bptn.weatherApp.jpa.User;
import com.bptn.weatherApp.jpa.Weather;
import com.bptn.weatherApp.repository.UserRepository;

import jakarta.persistence.EntityManager;

// Runs against the in-memory H2 "test" profile, never the real Supabase database
@SpringBootTest
@ActiveProfiles("test")
@Transactional
class UserRepositoryTests {

	@Autowired
	UserRepository userRepository;

	@Autowired
	EntityManager entityManager;

	private User newUser() {
		User user = new User();
		user.setFirstName("Ada");
		user.setLastName("Lovelace");
		user.setUsername("ada");
		user.setPassword("secret");
		user.setEmailId("ada@example.com");
		user.setEmailVerified(false);
		return user;
	}

	@Test
	void savesUserAndFindsByUsernameAndEmail() {
		User saved = userRepository.save(newUser());

		assertNotNull(saved.getUserId());
		assertEquals("Ada", userRepository.findByUsername("ada").orElseThrow().getFirstName());
		assertEquals("ada", userRepository.findByEmailId("ada@example.com").orElseThrow().getUsername());
		assertTrue(userRepository.findByUsername("nobody").isEmpty());
		assertTrue(userRepository.findByEmailId("nobody@example.com").isEmpty());
	}

	@Test
	void userLoadsItsWeathers() {
		User user = userRepository.save(newUser());

		City city = new City();
		entityManager.persist(city);

		Weather weather = new Weather();
		weather.setDescription("clear sky");
		weather.setTemp(new BigDecimal("21.50"));
		weather.setCity(city);
		weather.setUser(user);
		entityManager.persist(weather);

		// Push to the database and drop cached objects so the next read is a real query
		entityManager.flush();
		entityManager.clear();

		User found = userRepository.findByUsername("ada").orElseThrow();

		assertEquals(1, found.getWeathers().size());
		Weather foundWeather = found.getWeathers().get(0);
		assertEquals("clear sky", foundWeather.getDescription());
		assertEquals(city.getCityId(), foundWeather.getCity().getCityId());
		assertEquals(found.getUserId(), foundWeather.getUser().getUserId());

		// toString must not loop between User and Weather
		assertTrue(found.toString().contains("ada"));
		assertTrue(foundWeather.toString().contains("clear sky"));
	}

}
