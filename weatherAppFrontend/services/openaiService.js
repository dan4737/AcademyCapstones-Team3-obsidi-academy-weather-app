import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
});

export const generateWeatherInsights = async (weatherData) => {
    const response = await openai.chat.completions.create({
        model: "gpt-5-mini",
        messages: [
            {
                role: "system",
                content: `
          You are a helpful weather analyst.
          Explain current weather conditions in simple language.
          Use only the weather data provided.
          Do not invent forecasts.
          Do not provide clothing or activity recommendations.
          Keep your response between 3 and 5 sentences.
        `,
            },
            {
                role: "user",
                content: `Analyze these current weather conditions:
          ${JSON.stringify(weatherData)}`,
            },
        ],
        max_completion_tokens: 1000,
    });

    return response.choices[0].message.content;
};