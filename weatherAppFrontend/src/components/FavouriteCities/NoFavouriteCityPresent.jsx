import React from "react";
import { AiOutlineStar } from "react-icons/ai";

const NoFavouriteCityPresent = () => {
  return (
    <div className="flex items-center justify-center min-h-screen p-5 min-w-screen">
      <div className="max-w-xl p-8 text-center text-indigo-900 bg-black/20 shadow-xl lg:max-w-3xl rounded-3xl lg:p-12">
        <h3 className="text-2xl font-bold">We're happy you're here. </h3>
        <div className="flex justify-center my-6">
          <AiOutlineStar className="text-[144px] text-yellow-400" />
        </div>

        <p className="text-2xl font-bold">
          No favourite cities present yet. Search for a city in Live Weather
          Data, click on the star and come back here !
        </p>
      </div>
    </div>
  );
};

export default NoFavouriteCityPresent;
