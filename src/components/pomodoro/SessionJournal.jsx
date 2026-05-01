// src/components/pomodoro/SessionJournal.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY_JOURNAL = "ssp-session-journal";

function SessionJournal() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY_JOURNAL);
    if (!raw) return;
    try {
      setEntries(JSON.parse(raw));
    } catch {
      setEntries([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_JOURNAL, JSON.stringify(entries));
  }, [entries]);

  if (!entries.length) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-3 text-xs text-gray-500 dark:border-dark-200 dark:bg-dark-100 dark:text-gray-400">
        No session reflections yet. After each Pomodoro you can note what you
        accomplished here.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <AnimatePresence>
        {entries.map((entry) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="rounded-2xl bg-white px-3 py-2 text-xs shadow-sm dark:bg-dark-100"
          >
            <p className="text-[11px] text-gray-500 dark:text-gray-400">
              {new Date(entry.timestamp).toLocaleString()}
            </p>
            <p className="mt-1 text-gray-800 dark:text-gray-100">
              {entry.text}
            </p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default SessionJournal;