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
      setError("Couldn't get suggestions right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <button onClick={handleClick} disabled={loading || !weather}>
        {loading ? "Thinking..." : "What should I do today?"}
      </button>

      {error && <p role="alert">{error}</p>}

      {activities && (
        <div>
          <h3>Outdoor ideas</h3>
          <ul>{activities.outdoor.map((a, i) => <li key={i}>{a}</li>)}</ul>
          <h3>Indoor ideas</h3>
          <ul>{activities.indoor.map((a, i) => <li key={i}>{a}</li>)}</ul>
        </div>
      )}
    </section>
  );
}