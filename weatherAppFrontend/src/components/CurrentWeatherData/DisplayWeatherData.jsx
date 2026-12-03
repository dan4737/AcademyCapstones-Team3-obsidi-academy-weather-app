import React, { useState, useEffect } from "react";
import { BsEye, BsWater, BsThermometer, BsWind } from "react-icons/bs";
import {
  WiCelsius,
  WiSunrise,
  WiSunset,
  WiWindDeg,
  WiBarometer,
  WiDegrees,
} from "react-icons/wi";

import { TbWorldLatitude, TbWorldLongitude } from "react-icons/tb";
//Star icon to add the city to the favourite cities
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { toast } from "react-hot-toast";
import WhatToDo from "../WhatToDo";

import {
  createFavouriteCityApi,
  getFavouriteCitiesApi,
} from "../../util/ApiUtil";

const DisplayWeatherData = ({ apiResponse, currentUser }) => {
  //favouriteCities: store the favourite cities of the user into an array
  const [favouriteCities, setFavouriteCities] = useState([]);
  //isFavourite: used to track if the current city is already a favourite city
  const [isFavourite, setIsFavourite] = useState(false);

  //check if the current city is already among the favourite cities
  const checkIsFavourite = (cities) => {
    return cities.some((item) => item.city.cityId === apiResponse.city.cityId);
  };

  //fetch the favourite cities of the user and update the favourite flag
  const getMyFavouriteCities = async () => {
    const response = await getFavouriteCitiesApi(currentUser.token);

    if (response.status === 1) {
      setFavouriteCities(response.payLoad.favouriteCities);
      setIsFavourite(checkIsFavourite(response.payLoad.favouriteCities));
    }
  };

  //add the current city to the favourite cities
  const addFavouriteCity = async () => {
    //nothing to do if the city is already a favourite
    if (checkIsFavourite(favouriteCities)) {
      return;
    }

    const response = await createFavouriteCityApi(
      currentUser.token,
      apiResponse.city.cityId
    );

    if (response.status === 1) {
      toast(`${apiResponse.city.name} has been added to your favourite cities`);
      getMyFavouriteCities();
    } else {
      toast(response.payLoad);
    }
  };

  // fetch the favourite cities
  useEffect(() => {
    getFavouriteCitiesApi(currentUser.token).then((response) => {
      if (response.status === 1) {
        const cities = response.payLoad.favouriteCities;
        setFavouriteCities(cities);
        setIsFavourite(
          cities.some((item) => item.city.cityId === apiResponse.city.cityId)
        );
      }
    });
  }, [currentUser.token, apiResponse.city.cityId]);

  //getting the icon from the weather response
  let iconCode = apiResponse.icon;

  //generating image url with the icone code
  let iconUrl = "http://openweathermap.org/img/w/" + iconCode + ".png";

  const weatherForAI = {
    city: apiResponse.city.name,
    country: apiResponse.city.country.countryCode,
    temperatureC: parseInt(apiResponse.temp),
    feelsLikeC: parseInt(apiResponse.feelsLike),
    minTempC: parseInt(apiResponse.tempMin),
    maxTempC: parseInt(apiResponse.tempMax),
    conditions: apiResponse.description,
    cloudinessPercent: apiResponse.cloudsAll,
    humidityPercent: apiResponse.humidity,
    windSpeedMetersPerSecond: apiResponse.windSpeed,
    visibilityKm: apiResponse.visibility / 1000,
  };

  return (
    <div>
      {/* card top */}
      <div className="flex items-center gap-x-5">
        {/* icon */}
        <div className="text-[87px]">
          <img src={iconUrl} />
        </div>
        <div>
          {/* city name, country code */}
          <div className="text-2xl font-semibold">
            {apiResponse.city.name}, {apiResponse.city.country.countryCode}
          </div>
          {/* date */}
          <div>Last Updated: {apiResponse.updatedOn}</div>
        </div>
        {/* favourite city star */}
        <div className="ml-auto text-4xl">
          {isFavourite ? (
            <AiFillStar
              title="Already in your favourite cities"
              className="text-yellow-400"
            />
          ) : (
            <button
              type="button"
              title="Add to favourite cities"
              onClick={addFavouriteCity}
              className="cursor-pointer hover:text-yellow-400"
            >
              <AiOutlineStar />
            </button>
          )}
        </div>
      </div>
      {/* card body */}
      <div className="my-20">
        <div className="flex justify-center items-center">
          {/* temp */}
          <div className="text-[144px] leading-none font-light">
            {parseInt(apiResponse.temp)}
          </div>
          {/* celsius icon */}
          <div className="text-6xl">
            <WiCelsius />
          </div>
        </div>
        {/* weather description */}
        <div className="capitalize text-center">
          {apiResponse.description}
          <br />
          {/* weather cloudiness */}
          Cloudiness {apiResponse.cloudsAll} %
        </div>
      </div>
      {/* card bottom */}
      <div className="max-w-[378px] mx-auto flex flex-col gap-y-6">
        <div className="flex justify-between">
          <div className="flex items-center gap-x-2">
            {/* latitude icon */}
            <div className="text-[20px]">
              <TbWorldLatitude />
            </div>
            <div>
              {/* Latitude */}
              Latitude{" "}
              <span className="ml-2">{apiResponse.city.latitude} </span>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            {/* longitude icon */}
            <div className="text-[20px]">
              <TbWorldLongitude />
            </div>
            <div className="flex">
              {/* Longitude */}
              Longitude{" "}
              <span className="ml-2">{apiResponse.city.longitude}</span>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex items-center gap-x-2">
            {/* Visibility icon */}
            <div className="text-[20px]">
              <BsEye />
            </div>
            <div>
              {/* Visibility */}
              Visibility{" "}
              <span className="ml-2">{apiResponse.visibility / 1000} km</span>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <BsThermometer />
            </div>
            <div className="flex">
              {/* Feels Like */}
              Feels like
              <div className="flex ml-2 text-3xl">
                {parseInt(apiResponse.feelsLike)}
                <WiCelsius />
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <BsWater />
            </div>
            <div>
              {/* Humidity */}
              Humidity
              <span className="ml-2">{apiResponse.humidity} %</span>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <BsWind />
            </div>
            <div>
              {/* Wind Speed*/}
              Wind Speed{" "}
              <span className="ml-2">{apiResponse.windSpeed} m/s</span>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <BsThermometer />
            </div>
            <div className="flex">
              {/* Min Temp */}
              Min Temp
              <div className="flex ml-2 text-3xl">
                {parseInt(apiResponse.tempMin)}
                <WiCelsius />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <BsThermometer />
            </div>
            <div className="flex">
              {/* Max Temp */}
              Max Temp
              <div className="flex ml-2 text-3xl">
                {parseInt(apiResponse.tempMax)}
                <WiCelsius />
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <WiSunrise />
            </div>
            <div className="flex">
              {/* Sunrise*/}
              Sunrise
              <div className="flex ml-2 text-1xl">
                {new Date(apiResponse.sunrise).toLocaleTimeString()}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <WiSunset />
            </div>
            <div className="flex">
              {/* Sunset */}
              Sunset
              <div className="flex ml-2 text-1xl">
                {new Date(apiResponse.sunset).toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <WiWindDeg />
            </div>
            <div className="flex">
              {/* Wind direction */}
              Wind Direction
              <div className="flex ml-2 text-1xl">
                {apiResponse.windDirection}
                <div className="text-3xl">
                  <WiDegrees />
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            {/* icon */}
            <div className="text-[20px]">
              <WiBarometer />
            </div>
            <div className="flex">
              {/* Pressure */}
              Pressure
              <div className="flex ml-2 text-1xl">
                {apiResponse.pressure} hPa
              </div>
            </div>
          </div>
        </div>
      </div>
      <WhatToDo weather={weatherForAI} />
    </div>
  );
};

export default DisplayWeatherData;
