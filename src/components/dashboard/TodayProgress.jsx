import React from "react";

export const TodayProgress = ({ habits = [], tasks = [], onCompleteHabit = () => {}, onCompleteTask = () => {} }) => {
  const todayKey = new Date().toDateString();

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <div className="font-semibold mb-2">Today's Habits</div>
        {habits.length === 0 && <div className="text-gray-500">No habits yet.</div>}
        {habits.map(h => (
          <div key={h.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
            <div>
              <div className="font-medium">{h.name}</div>
              <div className="text-xs text-gray-500">Streak: {h.streak}d</div>
            </div>
            <button
              onClick={() => onCompleteHabit(h.id, todayKey)}
              className={`px-3 py-1 rounded ${h.doneDates && h.doneDates[todayKey] ? "bg-green-600 text-white" : "bg-gray-100"}`}
            >
              {h.doneDates && h.doneDates[todayKey] ? "Done" : "Mark done"}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white p-4 rounded shadow">
        <div className="font-semibold mb-2">Today's Tasks</div>
        {tasks.length === 0 && <div className="text-gray-500">No tasks yet.</div>}
        {tasks.map(t => (
          <div key={t.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
            <div>{t.title}</div>
            <input type="checkbox" checked={!!t.completed} onChange={() => onCompleteTask(t.id)} />
          </div>
        ))}
      </div>
    </div>
  );
};
