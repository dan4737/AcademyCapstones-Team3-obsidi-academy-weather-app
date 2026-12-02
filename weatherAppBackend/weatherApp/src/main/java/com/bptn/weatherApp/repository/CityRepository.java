package com.bptn.weatherApp.repository;

import com.bptn.weatherApp.jpa.City;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CityRepository extends JpaRepository<City, Integer> {

    Optional<City> findByWeatherCityId(Integer weatherCityId);
}
