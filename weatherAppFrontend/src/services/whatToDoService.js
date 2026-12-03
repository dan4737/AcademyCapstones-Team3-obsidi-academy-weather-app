export async function getActivitySuggestions(weather) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini", // check OpenAI's docs for current model names
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You suggest activities that suit the weather. Using ONLY the data provided, " +
            'reply with JSON in this exact shape: {"outdoor": ["..."], "indoor": ["..."]}. ' +
            "Give 3 to 4 short items in each list. Do not give clothing advice " +
            "and do not invent weather details.",
        },
        { role: "user", content: JSON.stringify(weather) },
      ],
    }),
  });

  if (!response.ok) throw new Error(`OpenAI request failed (${response.status})`);

  const data = await response.json();
  return JSON.parse(data.choices[0].message.content);
}