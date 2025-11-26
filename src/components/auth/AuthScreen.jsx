import React from "react";
import { useAuth } from "../../hooks/useAuth";

export const AuthScreen = () => {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-purple-100 flex items-center justify-center px-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">
          HabitFlow
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Track your habits. Build your future.
        </p>

        <button
          onClick={login}
          className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Continue
        </button>
      </div>
    </div>
  );
};
