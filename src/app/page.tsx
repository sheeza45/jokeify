"use client";
import { useState } from "react";

export default function Home() {
  const [joke, setJoke] = useState("");

  const getJoke = async () => {
    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await res.json();
      setJoke(`${data.setup} 🤔 ... ${data.punchline} 😂`);
    } catch (error) {
      setJoke("Oops! Koi problem hui 😅");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-white p-6">
      <h1 className="text-4xl font-bold mb-6">🎭 Random Joke Generator</h1>

      <button
        onClick={getJoke}
        className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-gray-200 transition"
      >
        😂 Get a Joke
      </button>

      {joke && (
        <p className="mt-6 text-lg bg-white/20 p-4 rounded-xl shadow-md max-w-lg text-center">
          {joke}
        </p>
      )}
    </main>
  );
}
