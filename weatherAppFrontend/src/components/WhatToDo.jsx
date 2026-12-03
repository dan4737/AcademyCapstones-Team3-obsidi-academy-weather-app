import { useState } from "react";
import { getActivitySuggestions } from "../services/whatToDoService";

export default function WhatToDo({ weather }) {
  const [activities, setActivities] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // showResult: whether the result card is open (the Hide and Show controls toggle it)
  const [showResult, setShowResult] = useState(true);

  async function handleClick() {
    setLoading(true);
    setError("");
    // open the result card again for the new result
    setShowResult(true);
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
    <section className="max-w-[378px] mx-auto mt-10 flex flex-col gap-y-3">
      <button
        type="button"
        onClick={handleClick}
        disabled={loading || !weather}
        className="w-full cursor-pointer rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Thinking..." : "What should I do today?"}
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
      {activities && showResult && (
        <div className="rounded-xl bg-white/40 p-5 flex flex-col gap-y-3">
          {/* card header: title and Hide control */}
          <div className="flex items-center justify-between gap-x-3">
            <h3 className="text-lg font-semibold">Things to do today</h3>
            <button
              type="button"
              onClick={() => setShowResult(false)}
              className="cursor-pointer text-sm underline opacity-70 hover:opacity-100"
            >
              Hide
            </button>
          </div>
          <div>
            <h4 className="font-semibold">Outdoor ideas</h4>
            <ul className="list-disc list-inside">
              {(activities.outdoor ?? []).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Indoor ideas</h4>
            <ul className="list-disc list-inside">
              {(activities.indoor ?? []).map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* shown in place of the card after Hide is clicked */}
      {activities && !showResult && (
        <button
          type="button"
          onClick={() => setShowResult(true)}
          className="self-start cursor-pointer text-sm underline opacity-70 hover:opacity-100"
        >
          Show activity ideas
        </button>
      )}
    </section>
  );
}
