package com.bptn.weatherApp.controller;

import java.util.List;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bptn.weatherApp.jpa.Weather;
import com.bptn.weatherApp.service.WeatherService;

@CrossOrigin
@RestController
@RequestMapping("/weathers")
public class WeatherController {

	final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	WeatherService weatherService;

	@GetMapping("/{city}/{save}")
	public Weather getWeather(@PathVariable String city, @PathVariable boolean save) {

		logger.debug("City: {}, Save: {}", city, save);

		return this.weatherService.getWeather(city, save);
	}

	@GetMapping
	@SecurityRequirement(name = "bearerAuth")
	public List<Weather> getWeather() {

		logger.debug("Retrieving Weather List");

		return this.weatherService.getWeathers();
	}

}
