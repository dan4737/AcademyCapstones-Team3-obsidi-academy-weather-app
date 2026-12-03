
import { useState } from "react";
import { generateWeatherInsights } from "../../../services/openaiService";

const AIWeatherInsights = ({ apiResponse }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [insight, setInsight] = useState("");
    const [error, setError] = useState("");

    const generateInsights = async () => {
        if (!apiResponse) return;

        try {
            setIsGenerating(true);
            setError("");
            setInsight("");

            // Extract existing weather data
            const weather = {
                city: apiResponse.city?.name,
                country: apiResponse.city?.country?.countryCode,
                temperature: apiResponse.temp,
                feelsLike: apiResponse.feelsLike,
                description: apiResponse.description,
                humidity: apiResponse.humidity,
                windSpeed: apiResponse.windSpeed,
                cloudiness: apiResponse.cloudsAll,
                minimumTemperature: apiResponse.tempMin,
                maximumTemperature: apiResponse.tempMax,
                visibilityKm:
                    apiResponse.visibility != null
                        ? apiResponse.visibility / 1000
                        : undefined,
                pressure: apiResponse.pressure,
            };

            // Call OpenAI
            const result = await generateWeatherInsights(weather);

            setInsight(result);

        } catch (err) {
            console.error("AI Weather Insights error:", err);
            setError(
                err.message || "Unable to generate weather insights."
            );
        } finally {
            setIsGenerating(false);
        }
    };

    if (!apiResponse) return null;

    return (
        <div className="mt-6 rounded-xl bg-white p-5 shadow-md">
            <h2 className="mb-2 text-xl font-semibold">
                AI Weather Insights
            </h2>

            <p className="mb-4 text-sm text-gray-600">
                Get an AI explanation of the current weather conditions.
            </p>

            <button
                onClick={generateInsights}
                disabled={isGenerating}
                className="rounded-lg bg-blue-600 px-5 py-2 text-white
                hover:bg-blue-700 disabled:cursor-not-allowed
                disabled:opacity-50"
            >
                {isGenerating
                    ? "Generating insights..."
                    : "Generate insights"}
            </button>

            {error && (
                <p className="mt-3 text-sm text-red-600">
                    {error}
                </p>
            )}

            {insight && (
                <div className="mt-4 rounded-lg bg-blue-50 p-4">
                    <h3 className="mb-2 font-semibold text-blue-800">
                        Weather analysis
                    </h3>

                    <p className="whitespace-pre-line text-gray-700">
                        {insight}
                    </p>
                </div>
            )}
        </div>
    );
};

export default AIWeatherInsights;
