package com.bptn.weatherApp.service;

import java.sql.Timestamp;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.bptn.weatherApp.domain.FavouriteCityResponse;
import com.bptn.weatherApp.exception.domain.CityNotFoundException;
import com.bptn.weatherApp.exception.domain.FavouriteCityExistsException;
import com.bptn.weatherApp.exception.domain.FavouriteCityMaxReachedException;
import com.bptn.weatherApp.exception.domain.FavouriteCityNotFoundException;
import com.bptn.weatherApp.exception.domain.FavouriteCityNotUserException;
import com.bptn.weatherApp.exception.domain.UserNotFoundException;
import com.bptn.weatherApp.jpa.City;
import com.bptn.weatherApp.jpa.FavouriteCity;
import com.bptn.weatherApp.jpa.User;
import com.bptn.weatherApp.provider.ResourceProvider;
import com.bptn.weatherApp.repository.CityRepository;
import com.bptn.weatherApp.repository.FavouriteCityRepository;
import com.bptn.weatherApp.repository.UserRepository;

@Service
public class FavouriteCityService {

	final Logger logger = LoggerFactory.getLogger(this.getClass());

	@Autowired
	ResourceProvider provider;

	@Autowired
	UserRepository userRepository;

	@Autowired
	CityRepository cityRepository;

	@Autowired
	FavouriteCityRepository favouriteCityRepository;

	private User getAuthenticatedUser() {

		String username = SecurityContextHolder.getContext().getAuthentication().getName();

		return this.userRepository.findByUsername(username)
				.orElseThrow(() -> new UserNotFoundException(String.format("Username doesn't exist, %s", username)));
	}

	public void createFavouriteCity(int cityId) {

		User user = this.getAuthenticatedUser();

		City city = this.cityRepository.findById(cityId)
				.orElseThrow(() -> new CityNotFoundException(String.format("City doesn't exist, %d", cityId)));

		if (this.favouriteCityRepository.findByUserAndCity(user, city).isPresent()) {
			throw new FavouriteCityExistsException(String.format("Favourite city already exists, %s", city.getName()));
		}

		if (this.favouriteCityRepository.countByUser(user) >= this.provider.getMaxFavouriteCities()) {
			throw new FavouriteCityMaxReachedException(String.format("Maximum number of favourite cities reached, %d", this.provider.getMaxFavouriteCities()));
		}

		FavouriteCity favouriteCity = new FavouriteCity();

		favouriteCity.setUser(user);
		favouriteCity.setCity(city);
		favouriteCity.setCreatedOn(new Timestamp(System.currentTimeMillis()));

		this.favouriteCityRepository.save(favouriteCity);

		logger.debug("Favourite City created: {}", favouriteCity);
	}

	public FavouriteCityResponse getFavouriteCities() {

		User user = this.getAuthenticatedUser();

		List<FavouriteCity> favouriteCities = this.favouriteCityRepository.findByUser(user);

		return new FavouriteCityResponse(favouriteCities, this.provider.getMaxFavouriteCities());
	}

	public void deleteFavouriteCity(int favouriteCityId) {

		User user = this.getAuthenticatedUser();

		FavouriteCity favouriteCity = this.favouriteCityRepository.findById(favouriteCityId)
				.orElseThrow(() -> new FavouriteCityNotFoundException(String.format("Favourite city doesn't exist, %d", favouriteCityId)));

		if (!favouriteCity.getUser().getUserId().equals(user.getUserId())) {
			throw new FavouriteCityNotUserException(String.format("Favourite city doesn't belong to the user, %d", favouriteCityId));
		}

		this.favouriteCityRepository.delete(favouriteCity);

		logger.debug("Favourite City deleted: {}", favouriteCity);
	}

}
