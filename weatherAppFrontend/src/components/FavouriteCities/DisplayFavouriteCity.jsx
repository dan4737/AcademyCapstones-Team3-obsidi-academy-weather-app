import React from "react";
import { TbWorldLatitude, TbWorldLongitude } from "react-icons/tb";
import { AiFillDelete } from "react-icons/ai";
import { toast } from "react-hot-toast";

import { deleteFavouriteCityApi } from "../../util/ApiUtil";

// Props:
// - favouriteCity: the favourite city record received from the API
// - currentUser: the currently logged-in user
// - loadOnDelete: function which reloads the favourite cities, the delete button is displayed only if it is present
const DisplayFavouriteCity = ({ favouriteCity, currentUser, loadOnDelete }) => {
  //delete the favourite city and reload the favourite cities
  const deleteFavouriteCity = async () => {
    const apiResponse = await deleteFavouriteCityApi(
      currentUser.token,
      favouriteCity.favouriteCityId
    );

    if (apiResponse.status === 1) {
      toast(`${favouriteCity.city.name} has been removed from your favourite cities`);
      loadOnDelete();
    } else {
      toast(apiResponse.payLoad);
    }
  };

  return (
    <div>
      {/* card top */}
      <div className="flex items-center justify-between gap-x-5">
        <div>
          {/* city name, country code */}
          <div className="text-2xl font-semibold">
            {favouriteCity.city.name}, {favouriteCity.city.country.countryCode}
          </div>
          {/* date */}
          <div>Last Updated: {favouriteCity.createdOn}</div>
        </div>
        {/* delete button */}
        {loadOnDelete && (
          <button
            type="button"
            title="Remove from favourite cities"
            onClick={deleteFavouriteCity}
            className="text-3xl text-purple-900 hover:text-red-600 cursor-pointer"
          >
            <AiFillDelete />
          </button>
        )}
      </div>
      {/* card bottom */}
      <div className="mt-8 flex justify-between">
        <div className="flex items-center gap-x-2">
          {/* latitude icon */}
          <div className="text-[20px]">
            <TbWorldLatitude />
          </div>
          <div>
            {/* Latitude */}
            Latitude{" "}
            <span className="ml-2">{favouriteCity.city.latitude}</span>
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
            <span className="ml-2">{favouriteCity.city.longitude}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisplayFavouriteCity;
