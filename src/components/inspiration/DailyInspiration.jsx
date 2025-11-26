import React from "react";

export const DailyInspiration = ({ onContinue }) => {
  const quotes = [
    "Your habits define your future.",
    "Small steps lead to big changes.",
    "Every day is a new chance.",
    "Believe in your routine.",
    "Discipline beats motivation.",
  ];

  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-purple-300 flex items-center justify-center px-6">
      <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full text-center">
        <h1 className="text-2xl font-semibold mb-4 text-purple-700">Daily Inspiration</h1>
        <p className="text-lg text-gray-700 italic mb-8">"{quote}"</p>

        <button
          onClick={onContinue}
          className="bg-purple-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Continue
        </button>
      </div>
    </div>
  );
};
