// src/components/PomodoroTimer.jsx

import React, { useEffect } from "react";
import { usePomodoro } from "../context/PomodoroContext.jsx";

function PomodoroTimer() {
  const {
    secondsLeft,
    isRunning,
    startTimer,
    pauseTimer,
    resetTimer,
    completeSession,
    setSecondsLeft,
  } = usePomodoro();

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          completeSession(); // increase totalSessionsToday
          return 25 * 60; // reset for next session
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, completeSession, setSecondsLeft]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="mt-4 flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-black/40 p-4 text-center text-white">
      <div className="text-4xl font-bold">
        {minutes}:{seconds}
      </div>

      <div className="flex gap-2">
        {!isRunning ? (
          <button
            onClick={startTimer}
            className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold"
          >
            Start
          </button>
        ) : (
          <button
            onClick={pauseTimer}
            className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-semibold"
          >
            Pause
          </button>
        )}

        <button
          onClick={resetTimer}
          className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default PomodoroTimer;