package com.bptn.weatherApp.service;

import com.bptn.weatherApp.exception.CityNotFoundException;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@RequiredArgsConstructor
@Service
public class ApiWeather {

   private final WebClient webClient;
   final String UNITS = "metric";
   final String API_KEY = "c23374b601205fd27f7563df84ecd883";
   final int CITY_NOT_FOUND = 404;

    public String getWeatherFromApi(String city) {

        return this.webClient.get()
                .uri(uriBuilder -> uriBuilder
                        .queryParam("q", city)
                        .queryParam("units", this.UNITS)
                        .queryParam("appid", this.API_KEY)
                        .build()
                )
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .onStatus(
                        status -> status.value()==this.CITY_NOT_FOUND,
                        response -> Mono.error(new CityNotFoundException("City doesn't exist: " + city))
                        )
                .bodyToMono(String.class)
                .block();
    }

}
