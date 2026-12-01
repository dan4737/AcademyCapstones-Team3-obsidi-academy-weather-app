package com.bptn.weatherApp;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import com.bptn.weatherApp.provider.ResourceProvider;

@SpringBootTest
@ActiveProfiles("test")
class ResourceProviderTests {

	private static final long ONE_DAY_MS = 86_400_000L;

	@Autowired
	ResourceProvider provider;

	@Test
	void loadsJwtSettingsFromConfigYml() {
		assertFalse(provider.getJwtSecret().isBlank());
		assertEquals(ONE_DAY_MS, provider.getJwtExpiration());
		assertEquals("Obsidi Academy", provider.getJwtIssuer());
		assertEquals("WeatherApp", provider.getJwtAudience());
		assertEquals("Bearer ", provider.getJwtPrefix());
		assertArrayEquals(
				new String[] { "/user/login", "/user/signup", "/user/reset/*", "/test/**", "/actuator/**", "/error" },
				provider.getJwtExcludedUrls());
	}

	@Test
	void loadsApiClientAndH2Settings() {
		assertEquals("https://api.openweathermap.org/data/2.5/weather", provider.getApiBaseUrl());
		assertEquals("http://localhost:3000", provider.getClientUrl());
		assertEquals("verify", provider.getClientVerifyParam());
		assertEquals(ONE_DAY_MS, provider.getClientVerifyExpiration());
		assertEquals("reset", provider.getClientResetParam());
		assertEquals(ONE_DAY_MS, provider.getClientResetExpiration());
		assertArrayEquals(new String[] { "-tcp", "-tcpAllowOthers", "-tcpPort", "9091" },
				provider.getH2ServerParams());
	}

	@Test
	void loadsJacksonSettingsFromApplicationYml() {
		assertEquals("America/Toronto", provider.getTimeZone());
		assertEquals("yyyy-MM-dd HH:mm:ss", provider.getDateFormat());
	}

}
