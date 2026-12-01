package com.bptn.weatherApp.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bptn.weatherApp.jpa.City;
import com.bptn.weatherApp.jpa.FavouriteCity;
import com.bptn.weatherApp.jpa.User;

public interface FavouriteCityRepository extends JpaRepository<FavouriteCity, Integer> {

	List<FavouriteCity> findByUser(User user);

	Optional<FavouriteCity> findByUserAndCity(User user, City city);

	long countByUser(User user);

}
