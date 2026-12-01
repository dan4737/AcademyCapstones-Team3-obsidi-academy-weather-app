package com.bptn.weatherApp.repository;

import com.bptn.weatherApp.jpa.Country;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CountryRepository extends JpaRepository<Country, Integer> {
    Optional<Country> findByCountryCode(String countryCode);

}
