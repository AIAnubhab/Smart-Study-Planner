// src/context/StreakContext.jsx
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY_STREAK = "ssp-streaks";

const StreakContext = createContext();

function dateKey(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateKey(d);
}

function getTodayKey() {
  return dateKey(new Date());
}

export function StreakProvider({ children }) {
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [lastActiveDay, setLastActiveDay] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY_STREAK);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      setCurrentStreak(parsed.currentStreak || 0);
      setLongestStreak(parsed.longestStreak || 0);
      setLastActiveDay(parsed.lastActiveDay || null);
    } catch {
      setCurrentStreak(0);
      setLongestStreak(0);
      setLastActiveDay(null);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY_STREAK,
      JSON.stringify({
        currentStreak,
        longestStreak,
        lastActiveDay,
      })
    );
  }, [currentStreak, longestStreak, lastActiveDay]);

  const registerActivityToday = useCallback(() => {
    const today = getTodayKey();
    if (lastActiveDay === today) return;

    if (lastActiveDay === getYesterdayKey()) {
      setCurrentStreak((prev) => {
        const next = prev + 1;
        setLongestStreak((ls) => Math.max(ls, next));
        return next;
      });
    } else {
      setCurrentStreak(1);
      setLongestStreak((ls) => Math.max(ls, 1));
    }

    setLastActiveDay(today);
  }, [lastActiveDay]);

  const resetStreak = useCallback(() => {
    setCurrentStreak(0);
    setLastActiveDay(null);
  }, []);

  const value = useMemo(
    () => ({
      currentStreak,
      longestStreak,
      lastActiveDay,
      registerActivityToday,
      resetStreak,
    }),
    [
      currentStreak,
      longestStreak,
      lastActiveDay,
      registerActivityToday,
      resetStreak,
    ]
  );

  return (
    <StreakContext.Provider value={value}>
      {children}
    </StreakContext.Provider>
  );
}

export function useStreak() {
  const ctx = useContext(StreakContext);
  if (!ctx) {
    throw new Error("useStreak must be used within StreakProvider");
  }
  return ctx;
}