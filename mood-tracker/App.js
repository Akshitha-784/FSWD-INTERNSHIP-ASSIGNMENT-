import React, { useState } from "react";
import "./App.css";

function App() {
  const [mood, setMood] = useState("😊");

  return (
    <div className="container">
      <h1>Mood Tracker</h1>

      <h2>Your Mood: {mood}</h2>

      <div className="buttons">
        <button onClick={() => setMood("😊 Happy")}>Happy</button>
        <button onClick={() => setMood("😢 Sad")}>Sad</button>
        <button onClick={() => setMood("😡 Angry")}>Angry</button>
        <button onClick={() => setMood("😴 Sleepy")}>Sleepy</button>
      </div>
    </div>
  );
}

export default App;