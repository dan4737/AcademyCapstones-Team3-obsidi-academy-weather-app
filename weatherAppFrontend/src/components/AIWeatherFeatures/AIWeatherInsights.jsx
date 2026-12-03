
import { useState } from "react";
import { generateWeatherInsights } from "../../../services/openaiService";

const AIWeatherInsights = ({ apiResponse }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [insight, setInsight] = useState("");
    const [error, setError] = useState("");
    // showResult: whether the result card is open (the Hide and Show controls toggle it)
    const [showResult, setShowResult] = useState(true);

    const generateInsights = async () => {
        if (!apiResponse) return;

        try {
            setIsGenerating(true);
            setError("");
            setInsight("");
            // open the result card again for the new result
            setShowResult(true);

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
        <section className="max-w-[378px] mx-auto mt-4 flex flex-col gap-y-3">
            <button
                type="button"
                onClick={generateInsights}
                disabled={isGenerating}
                className="w-full cursor-pointer rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isGenerating
                    ? "Generating insights..."
                    : "What's the weather like?"}
            </button>

            {error && (
                <p
                    role="alert"
                    className="rounded-lg bg-white/40 px-4 py-2 text-sm text-red-700"
                >
                    {error}
                </p>
            )}

            {/* result card */}
            {insight && showResult && (
                <div className="rounded-xl bg-white/40 p-5 flex flex-col gap-y-3">
                    {/* card header: title and Hide control */}
                    <div className="flex items-center justify-between gap-x-3">
                        <h3 className="text-lg font-semibold">
                            Weather insights
                        </h3>
                        <button
                            type="button"
                            onClick={() => setShowResult(false)}
                            className="cursor-pointer text-sm underline opacity-70 hover:opacity-100"
                        >
                            Hide
                        </button>
                    </div>

                    <p className="whitespace-pre-line">
                        {insight}
                    </p>
                </div>
            )}

            {/* shown in place of the card after Hide is clicked */}
            {insight && !showResult && (
                <button
                    type="button"
                    onClick={() => setShowResult(true)}
                    className="self-start cursor-pointer text-sm underline opacity-70 hover:opacity-100"
                >
                    Show weather insights
                </button>
            )}
        </section>
    );
};

export default AIWeatherInsights;
