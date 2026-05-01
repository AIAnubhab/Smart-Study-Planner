// src/context/PomodoroContext.jsx

import React, { createContext, useContext, useState } from "react";

const PomodoroContext = createContext(null);

export function PomodoroProvider({ children }) {
  // how many pomodoro work sessions finished today
  const [totalSessionsToday, setTotalSessionsToday] = useState(0);

  // simple state: is timer running, seconds left in this session
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60); // 25 min

  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(25 * 60);
  };

  // call this when one work session completes
  const completeSession = () => {
    setTotalSessionsToday((prev) => prev + 1);
    resetTimer();
  };

  const value = {
    totalSessionsToday,
    isRunning,
    secondsLeft,
    startTimer,
    pauseTimer,
    resetTimer,
    completeSession,
    setSecondsLeft, // used by timer component to tick down
  };

  return (
    <PomodoroContext.Provider value={value}>
      {children}
    </PomodoroContext.Provider>
  );
}

export function usePomodoro() {
  const ctx = useContext(PomodoroContext);
  if (!ctx) {
    throw new Error("usePomodoro must be used inside PomodoroProvider");
  }
  return ctx;
}