import React, { useEffect, useState } from "react";

export const Timer = ({ initialMinutes = 25, title = "Timer", onComplete }) => {
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSecondsLeft(v => v - 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      setRunning(false);
      onComplete?.();
    }
  }, [secondsLeft, onComplete]);

  const minutes = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm text-gray-500">{title}</div>
          <div className="text-2xl font-semibold">{`${minutes.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`}</div>
        </div>
        <div className="space-x-2">
          {!running ? (
            <button onClick={() => setRunning(true)} className="px-3 py-1 bg-green-600 text-white rounded">Start</button>
          ) : (
            <button onClick={() => setRunning(false)} className="px-3 py-1 bg-yellow-400 rounded">Pause</button>
          )}
          <button onClick={() => { setSecondsLeft(initialMinutes * 60); setRunning(false); }} className="px-3 py-1 bg-gray-200 rounded">Reset</button>
        </div>
      </div>
    </div>
  );
};
