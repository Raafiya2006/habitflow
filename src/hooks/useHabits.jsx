import { useEffect, useState } from "react";

const STORAGE_KEY = "habitflow_habits_v1";

export function useHabits() {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setHabits(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  const addHabit = (name) => {
    const newHabit = {
      id: Date.now().toString(),
      name,
      createdAt: new Date().toISOString(),
      streak: 0,
      doneDates: {},
    };
    setHabits((s) => [newHabit, ...s]);
  };

  const toggleHabitCompletion = (id, dateStr = new Date().toDateString()) => {
    setHabits((list) =>
      list.map((h) => {
        if (h.id !== id) return h;
        const doneDates = { ...h.doneDates };
        if (doneDates[dateStr]) delete doneDates[dateStr];
        else doneDates[dateStr] = true;

        // recompute simple streak
        let streak = 0;
        for (let i = 0; i < 365; i++) {
          const d = new Date(dateStr);
          d.setDate(d.getDate() - i);
          if (doneDates[d.toDateString()]) streak++;
          else break;
        }

        return { ...h, doneDates, streak };
      })
    );
  };

  return { habits, addHabit, toggleHabitCompletion, setHabits };
}
