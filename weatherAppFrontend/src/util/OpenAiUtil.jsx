import axios from "axios";

// OpenAI endpoint that takes a list of messages and returns the model's reply
const OPENAI_URL = "https://api.openai.com/v1/chat/completions";

// The API key is read from the .env file (never written in the code, never committed to git).
// Vite only exposes variables that start with VITE_ to the front end.
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// The model to use. It can be changed from the .env file without touching the code.
const OPENAI_MODEL = import.meta.env.VITE_OPENAI_MODEL || "gpt-4.1-mini";

// Same response shape as the functions in ApiUtil: status 1 = success, status 0 = failure
const frameResponse = (
  reqStatus = 0,
  reqPayLoad = "Could not get a clothing suggestion. Please try again later."
) => {
  return {
    status: reqStatus,
    payLoad: reqPayLoad,
  };
};

// System message: tells the model what role to play and the exact format to reply in.
// Asking for JSON lets the front end show each part of the answer in its own section.
const SYSTEM_PROMPT = `You are a helpful clothing assistant inside a weather app.
You are given the current weather for a city. Suggest what a person should wear outside today.
Reply only with a JSON object in exactly this shape:
{
  "summary": "one short sentence describing the conditions to expect",
  "outfit": ["3 to 5 short clothing items, covering top, bottom and footwear"],
  "accessories": ["0 to 4 short items to bring, such as umbrella, sunglasses or gloves"],
  "tip": "one short practical tip for this weather"
}
Base every suggestion on the weather values you are given. Keep every item short.`;

// User message: turns the weather record from our back end into plain text for the model
const buildWeatherPrompt = (weatherData) => {
  return `City: ${weatherData.city.name}, ${weatherData.city.country.countryCode}
Weather: ${weatherData.description}
Temperature: ${weatherData.temp} °C (feels like ${weatherData.feelsLike} °C)
Today's range: ${weatherData.tempMin} °C to ${weatherData.tempMax} °C
Humidity: ${weatherData.humidity} %
Wind speed: ${weatherData.windSpeed} m/s
Cloudiness: ${weatherData.cloudsAll} %
Visibility: ${weatherData.visibility / 1000} km`;
};

// Turns an error from the OpenAI request into a message that is friendly to show to the user
const getErrorMessage = (err) => {
  // err.response is missing when the request never reached OpenAI (for example, no internet)
  if (!err.response) {
    return "Could not reach the AI service. Please check your internet connection.";
  }
  if (err.response.status === 401) {
    return "The OpenAI API key is invalid. Please check the key in your .env file.";
  }
  if (err.response.status === 429) {
    return "The AI service is busy or the usage limit has been reached. Please try again later.";
  }
  return "Could not get a clothing suggestion. Please try again later.";
};

// API to get a clothing suggestion from OpenAI for the given weather
// Parameters:
// - weatherData: the weather record of the searched city (the same object the weather card displays)
// Returns { status: 1, payLoad: { summary, outfit, accessories, tip } } on success
// or { status: 0, payLoad: "error message" } on failure
export const getClothingSuggestionApi = async (weatherData) => {
  let response = frameResponse();

  // Stop early with a clear message if the key was never set up
  if (!OPENAI_API_KEY) {
    return frameResponse(
      0,
      "The OpenAI API key is missing. Add VITE_OPENAI_API_KEY to your .env file and restart the app."
    );
  }

  try {
    // Request body: the model, the two messages, and a request for a JSON reply
    const body = {
      model: OPENAI_MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildWeatherPrompt(weatherData) },
      ],
      response_format: { type: "json_object" },
    };

    // OpenAI expects the key in the Authorization header as a Bearer token
    const headers = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
    };

    const apiResponse = await axios.post(OPENAI_URL, body, headers);

    if (apiResponse.status === 200) {
      // The reply text is inside the first choice; it is a JSON string, so parse it into an object
      const suggestion = JSON.parse(apiResponse.data.choices[0].message.content);

      response = frameResponse(1, {
        summary: suggestion.summary || "",
        // Make sure the lists are always arrays so the component can safely loop over them
        outfit: Array.isArray(suggestion.outfit) ? suggestion.outfit : [],
        accessories: Array.isArray(suggestion.accessories)
          ? suggestion.accessories
          : [],
        tip: suggestion.tip || "",
      });
    }
  } catch (err) {
    // Covers both a failed request and a reply that is not valid JSON
    response = frameResponse(0, getErrorMessage(err));
    console.log(err);
  }

  return response;
};
