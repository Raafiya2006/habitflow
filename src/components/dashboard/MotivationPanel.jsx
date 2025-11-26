import React from "react";

export const MotivationPanel = ({ dailyQuote = "", coachInsight = "", weeklyProgress = 0 }) => {
  return (
    <div className="bg-white p-4 rounded shadow space-y-4">
      <div className="text-sm text-gray-500">Daily Inspiration</div>
      <div className="italic text-gray-700">"{dailyQuote}"</div>
      <div className="text-sm text-gray-500">Coach</div>
      <div className="text-sm text-gray-700">{coachInsight}</div>
      <div>
        <div className="text-sm text-gray-500">Weekly Progress</div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div className="bg-indigo-600 h-3 rounded-full" style={{ width: `${weeklyProgress}%` }} />
        </div>
      </div>
    </div>
  );
};
