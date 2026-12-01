package com.bptn.weatherApp;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import com.bptn.weatherApp.jpa.City;
import com.bptn.weatherApp.jpa.User;
import com.bptn.weatherApp.jpa.Weather;
import com.bptn.weatherApp.repository.UserRepository;
import com.bptn.weatherApp.repository.WeatherRepository;

import jakarta.persistence.EntityManager;

// Runs against the in-memory H2 "test" profile, never the real Supabase database
@SpringBootTest
@ActiveProfiles("test")
@Transactional
class WeatherRepositoryTests {

	@Autowired
	UserRepository userRepository;

	@Autowired
	WeatherRepository weatherRepository;

	@Autowired
	EntityManager entityManager;

	private User saveUser(String username) {
		User user = new User();
		user.setUsername(username);
		user.setEmailId(username + "@example.com");
		return userRepository.save(user);
	}

	private void saveWeathers(User user, City city, int count) {
		for (int i = 0; i < count; i++) {
			Weather weather = new Weather();
			weather.setDescription(user.getUsername() + i);
			weather.setCity(city);
			weather.setUser(user);
			weatherRepository.save(weather);
		}
	}

	@Test
	void findsLatestTenWeathersForUserNewestFirst() {
		User ada = saveUser("ada");
		User bob = saveUser("bob");
		City city = new City();
		entityManager.persist(city);

		saveWeathers(ada, city, 12);
		saveWeathers(bob, city, 3);
		entityManager.flush();
		entityManager.clear();

		List<Weather> adaWeathers = weatherRepository.findFirst10ByUserOrderByWeatherIdDesc(ada);

		assertEquals(10, adaWeathers.size());
		assertEquals("ada11", adaWeathers.get(0).getDescription());
		assertTrue(adaWeathers.stream().allMatch(w -> w.getDescription().startsWith("ada")));
		for (int i = 1; i < adaWeathers.size(); i++) {
			assertTrue(adaWeathers.get(i - 1).getWeatherId() > adaWeathers.get(i).getWeatherId());
		}

		assertEquals(3, weatherRepository.findFirst10ByUserOrderByWeatherIdDesc(bob).size());
	}

}
