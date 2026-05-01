// src/context/FocusGoalContext.jsx
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY_FOCUS_GOAL = "ssp-focus-goal";

const FocusGoalContext = createContext();

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function FocusGoalProvider({ children }) {
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(120);
  const [progressByDay, setProgressByDay] = useState({});

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY_FOCUS_GOAL);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      setDailyGoalMinutes(parsed.dailyGoalMinutes || 120);
      setProgressByDay(parsed.progressByDay || {});
    } catch {
      setDailyGoalMinutes(120);
      setProgressByDay({});
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY_FOCUS_GOAL,
      JSON.stringify({
        dailyGoalMinutes,
        progressByDay,
      })
    );
  }, [dailyGoalMinutes, progressByDay]);

  const addFocusMinutes = useCallback((minutes) => {
    const key = getTodayKey();
    setProgressByDay((prev) => ({
      ...prev,
      [key]: (prev[key] || 0) + minutes,
    }));
  }, []);

  const resetTodayProgress = useCallback(() => {
    const key = getTodayKey();
    setProgressByDay((prev) => {
      const copy = { ...prev };
      copy[key] = 0;
      return copy;
    });
  }, []);

  const todayProgress = useMemo(() => {
    const key = getTodayKey();
    return progressByDay[key] || 0;
  }, [progressByDay]);

  const completionRatio = useMemo(() => {
    if (!dailyGoalMinutes) return 0;
    return Math.min(1, todayProgress / dailyGoalMinutes);
  }, [dailyGoalMinutes, todayProgress]);

  const value = useMemo(
    () => ({
      dailyGoalMinutes,
      setDailyGoalMinutes,
      todayProgress,
      completionRatio,
      addFocusMinutes,
      resetTodayProgress,
      progressByDay,
    }),
    [
      dailyGoalMinutes,
      todayProgress,
      completionRatio,
      addFocusMinutes,
      resetTodayProgress,
      progressByDay,
    ]
  );

  return (
    <FocusGoalContext.Provider value={value}>
      {children}
    </FocusGoalContext.Provider>
  );
}

export function useFocusGoal() {
  const ctx = useContext(FocusGoalContext);
  if (!ctx) {
    throw new Error("useFocusGoal must be used within FocusGoalProvider");
  }
  return ctx;
}