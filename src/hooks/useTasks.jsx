import { useEffect, useState } from "react";

const TASKS_KEY = "habitflow_tasks_v1";

export function useTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(TASKS_KEY);
    if (raw) setTasks(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    const t = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((s) => [t, ...s]);
  };

  const toggleTaskCompletion = (id) => {
    setTasks((s) => s.map(t => t.id === id ? {...t, completed: !t.completed} : t));
  };

  return { tasks, addTask, toggleTaskCompletion, setTasks };
}
