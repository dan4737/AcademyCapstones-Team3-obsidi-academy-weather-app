import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

import { getFavouriteCitiesApi } from "../../util/ApiUtil";

import DisplayFavouriteCity from "./DisplayFavouriteCity";
import NoFavouriteCityPresent from "./NoFavouriteCityPresent";
import LoadingIndicator from "../LoadingIndicator/LoadingIndicator";
import TokenExpirationPage from "../TokenExpirationPage/TokenExpirationPage";

const FavouriteCities = ({ currentUser }) => {
  //favouriteCities: store the favourite cities of the user into an array
  const [favouriteCities, setFavouriteCities] = useState([]);
  //tokenExpired: used to track whether or not the user's authentication token has expired
  const [tokenExpired, setTokenExpired] = useState(false);
  //loading: used to show/hide the loading indicator
  const [loading, setLoading] = useState(true);

  //update the state variables based on the response received from the API
  const handleApiResponse = (apiResponse) => {
    if (apiResponse.status === 1) {
      setFavouriteCities(apiResponse.payLoad.favouriteCities);
    } else if (apiResponse.payLoad === "Token has Expired") {
      setTokenExpired(true);
    } else {
      toast(apiResponse.payLoad);
    }

    setLoading(false);
  };

  //fetch all the favourite cities added by the user, used to reload after a delete
  const getMyFavouriteCities = async () => {
    setLoading(true);

    handleApiResponse(await getFavouriteCitiesApi(currentUser.token));
  };

  //fetch the favourite cities when the component mounts
  useEffect(() => {
    getFavouriteCitiesApi(currentUser.token).then((apiResponse) => {
      handleApiResponse(apiResponse);
    });
  }, [currentUser.token]);

  //if the session has expired render TokenExpirationPage
  if (tokenExpired) {
    return <TokenExpirationPage />;
  }

  //show the loading indicator while the data is being fetched
  if (loading) {
    return <LoadingIndicator />;
  }

  //if there are no favourite cities, render the NoFavouriteCityPresent component
  if (favouriteCities.length === 0) {
    return (
      <div>
        <NoFavouriteCityPresent />
      </div>
    );
  }
  //if there are favourite cities, render the DisplayFavouriteCity component for each one
  else {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {favouriteCities.map((item) => (
          <div
            key={item.favouriteCityId}
            className="bg-black/20 text-purple-900 backdrop-blur-[80px] py-12 px-6 rounded-lg overflow-hidden"
          >
            <DisplayFavouriteCity
              favouriteCity={item}
              currentUser={currentUser}
              loadOnDelete={getMyFavouriteCities}
            />
          </div>
        ))}
      </div>
    );
  }
};

export default FavouriteCities;
