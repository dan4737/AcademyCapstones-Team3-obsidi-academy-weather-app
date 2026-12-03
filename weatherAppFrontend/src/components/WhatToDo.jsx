import { useState } from "react";
import { getActivitySuggestions } from "../services/whatToDoService";

export default function WhatToDo({ weather }) {
  const [activities, setActivities] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleClick() {
    setLoading(true);
    setError("");
    try {
      setActivities(await getActivitySuggestions(weather));
    } catch (err) {
      console.error(err);
      setError("Couldn't get suggestions right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-[378px] mx-auto mt-10 flex flex-col gap-y-4">
      <button
        onClick={handleClick}
        disabled={loading || !weather}
        className="cursor-pointer rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Thinking..." : "What should I do today?"}
      </button>

      {error && (
        <p role="alert" className="text-red-500">
          {error}
        </p>
      )}

      {activities && (
        <div className="flex flex-col gap-y-4">
          <div>
            <h3 className="text-lg font-semibold">Outdoor ideas</h3>
            <ul className="list-disc pl-6">
              {(activities.outdoor ?? []).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Indoor ideas</h3>
            <ul className="list-disc pl-6">
              {(activities.indoor ?? []).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
