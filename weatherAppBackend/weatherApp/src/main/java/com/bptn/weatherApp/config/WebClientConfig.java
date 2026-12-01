package com.bptn.weatherApp.config;

import com.bptn.weatherApp.provider.ResourceProvider;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.beans.factory.annotation.Autowired;


@Configuration
public class WebClientConfig {

    @Autowired
    ResourceProvider provider;
    @Bean
    public WebClient webClient(
            WebClient.Builder builder) {

        return builder
                .baseUrl("https://api.openweathermap.org/data/2.5/weather")
                .defaultCookie("cookieKey", "cookieValue")
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .build();
    }
}