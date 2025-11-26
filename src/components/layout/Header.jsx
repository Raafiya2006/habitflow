import React from "react";
import { useAuth } from "../../hooks/useAuth";

export const Header = ({ onAddHabit }) => {
  const { logout } = useAuth();

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">HabitFlow</h1>

      <div className="flex gap-3">
        <button
          onClick={onAddHabit}
          className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700"
        >
          + Add Habit
        </button>

        <button
          onClick={logout}
          className="bg-gray-200 px-4 py-1 rounded hover:bg-gray-300"
        >
          Logout
        </button>
      </div>
    </header>
  );
};
