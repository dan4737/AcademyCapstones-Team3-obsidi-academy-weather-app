package com.bptn.weatherApp.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
    info = @Info(
        title = "Weather App API",
        version = "1.0",
        description = "REST API for Weather application RETRIEVING weather data from OpenWeatherMap API BY city name and country code."
    )
)
public class OpenApiConfig {
}