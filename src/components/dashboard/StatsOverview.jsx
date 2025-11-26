import React from "react";

export const StatsOverview = ({ currentStreak=0, weeklyGoals=0, monthlyXP=0, perfectDays=0 }) => {
  const stats = [
    { label: "Current Streak", value: `${currentStreak}d` },
    { label: "Weekly Goals", value: `${weeklyGoals}%` },
    { label: "Monthly XP", value: monthlyXP },
    { label: "Perfect Days", value: perfectDays }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map(s => (
        <div key={s.label} className="bg-white p-4 rounded shadow">
          <div className="text-sm text-gray-500">{s.label}</div>
          <div className="text-lg font-semibold">{s.value}</div>
        </div>
      ))}
    </div>
  );
};
