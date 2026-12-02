//add the imports
import React, { useState, useEffect } from "react";

import { getHistoryWeatherDataApi } from "../../util/ApiUtil";

import DisplayWeatherData from "../CurrentWeatherData/DisplayWeatherData";

import NoHistoryWeatherPresent from "./NoHistoryWeatherPresent";

import LoadingIndicator from "../LoadingIndicator/LoadingIndicator";

import TokenExpirationPage from "../TokenExpirationPage/TokenExpirationPage";

import { toast } from "react-hot-toast";

const HistoryWeatherData = ({ currentUser }) => {
  //result-store the history weather data results into an array
  const [results, setResults] = useState([]);
  //tokenExpired: used to track whether or not the user's authentication token has expired
  const [tokenExpired, setTokenExpired] = useState(false);
  //data: used to track if there is any history weather data available
  const [data, setData] = useState(null);
  //loading: used to show/hide the loading indicator
  const [loading, setLoading] = useState(true);

  //fetch all the weather data the user has searched for
  const getMyResults = async () => {
    setLoading(true);

    const apiResponse = await getHistoryWeatherDataApi(currentUser.token);

    if (apiResponse.status === 1) {
      if (apiResponse.payLoad.length > 0) {
        //history weather data is available
        setResults(apiResponse.payLoad);
        setData(true);
      } else {
        //no history weather data is available
        setData(false);
      }
    } else if (apiResponse.payLoad === "Token has Expired") {
      //authentication token has expired
      setTokenExpired(true);
    } else {
      toast(apiResponse.payLoad);
    }

    setLoading(false);
  };

  // The lesson fetches once on mount with an empty dependency array.
  /* oxlint-disable react/set-state-in-effect, react-hooks/exhaustive-deps */
  useEffect(() => {
    getMyResults();
  }, []);
  /* oxlint-enable react/set-state-in-effect, react-hooks/exhaustive-deps */

  //if the session has expired render TokenExpirationPage
  if (tokenExpired) {
    return <TokenExpirationPage />;
  }

  //show the loading indicator while the data is being fetched
  if (loading) {
    return <LoadingIndicator />;
  }

  //if there is no history weather data available, render the NoHistoryWeatherPresent component
  if (!data) {
    return (
      <div>
        <NoHistoryWeatherPresent />
      </div>
    );
  }
  //if there is history weather data available, render the DisplayWeatherData component for each result
  else {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {results.map((item, index) => (
          <div
            key={index}
            className="bg-black/20 text-purple-900 backdrop-blur-[80px] py-12 px-6 rounded-lg overflow-hidden"
          >
            <DisplayWeatherData apiResponse={item} currentUser={currentUser} />
          </div>
        ))}
      </div>
    );
  }
};

export default HistoryWeatherData;
