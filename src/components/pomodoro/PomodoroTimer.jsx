// src/components/pomodoro/PomodoroTimer.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePomodoro } from "../../context/PomodoroContext.jsx";
import { useFocusGoal } from "../../context/FocusGoalContext.jsx";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

function PomodoroTimer({ onSessionComplete }) {
  const { startSession, completeSession } = usePomodoro();
  const { addFocusMinutes } = useFocusGoal();
  const [mode, setMode] = useState("focus");
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setRunning(false);
          if (mode === "focus") {
            const minutes = Math.round(FOCUS_SECONDS / 60);
            addFocusMinutes(minutes);
          }
          onSessionComplete(mode);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [running, mode, addFocusMinutes, onSessionComplete]);

  const formatted = `${String(Math.floor(secondsLeft / 60)).padStart(
    2,
    "0"
  )}:${String(secondsLeft % 60).padStart(2, "0")}`;

  const handleStart = () => {
    if (running) return;
    setRunning(true);
    startSession(mode);
  };

  const handlePause = () => {
    setRunning(false);
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS);
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setRunning(false);
    setSecondsLeft(nextMode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS);
  };

  return (
    <div className="glass rounded-2xl border border-gray-100 p-4 shadow-lg dark:border-dark-200">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">
          Pomodoro focus timer
        </p>
        <div className="flex gap-1 rounded-full bg-gray-100 p-1 text-xs dark:bg-dark-200">
          <button
            type="button"
            onClick={() => switchMode("focus")}
            className={`rounded-full px-2 py-0.5 ${
              mode === "focus"
                ? "bg-white text-gray-900 shadow-sm dark:bg-dark-100 dark:text-gray-50"
                : "text-gray-500"
            }`}
          >
            Focus
          </button>
          <button
            type="button"
            onClick={() => switchMode("break")}
            className={`rounded-full px-2 py-0.5 ${
              mode === "break"
                ? "bg-white text-gray-900 shadow-sm dark:bg-dark-100 dark:text-gray-50"
                : "text-gray-500"
            }`}
          >
            Break
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <motion.div
          className="flex h-32 w-32 items-center justify-center rounded-full border-8 border-gray-200 bg-white text-2xl font-semibold text-gray-900 shadow-inner dark:border-dark-200 dark:bg-dark-100 dark:text-gray-50"
          animate={{ scale: running ? 1.02 : 1 }}
          transition={{ duration: 0.2, repeat: running ? Infinity : 0, repeatType: "reverse" }}
        >
          {formatted}
        </motion.div>
        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={handleStart}
            className="rounded-2xl bg-primary-500 px-3 py-1.5 text-xs font-medium text-white shadow-md transition hover:bg-primary-600 dark:bg-primary-400 dark:hover:bg-primary-300"
          >
            Start
          </button>
          <button
            type="button"
            onClick={handlePause}
            className="rounded-2xl border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 shadow-sm hover:bg-gray-50 dark:border-dark-200 dark:bg-dark-100 dark:text-gray-200 dark:hover:bg-dark-50"
          >
            Pause
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-2xl border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 shadow-sm hover:bg-gray-50 dark:border-dark-200 dark:bg-dark-100 dark:text-gray-200 dark:hover:bg-dark-50"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default PomodoroTimer;