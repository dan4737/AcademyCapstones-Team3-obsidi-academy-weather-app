package com.bptn.weatherApp;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

// Run against the in-memory H2 "test" profile, not the real Supabase database
@SpringBootTest
@ActiveProfiles("test")
class WeatherAppApplicationTests {

	@Test
	void contextLoads() {
	}

}
