// src/components/pomodoro/PomodoroWithJournal.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PomodoroTimer from "./PomodoroTimer.jsx";
import PomodoroWithJournal from "../components/pomodoro/PomodoroWithJournal.jsx";
const STORAGE_KEY_JOURNAL = "ssp-session-journal";

function PomodoroWithJournal() {
  const [showModal, setShowModal] = useState(false);
  const [lastMode, setLastMode] = useState("focus");
  const [notes, setNotes] = useState("");

  const saveEntry = () => {
    const raw = localStorage.getItem(STORAGE_KEY_JOURNAL);
    let entries = [];
    if (raw) {
      try {
        entries = JSON.parse(raw);
      } catch {
        entries = [];
      }
    }
    const entry = {
      id: Date.now().toString(),
      mode: lastMode,
      text: notes.trim() || "Completed a session.",
      timestamp: new Date().toISOString(),
    };
    entries.unshift(entry);
    localStorage.setItem(STORAGE_KEY_JOURNAL, JSON.stringify(entries));
  };

  const handleSessionComplete = (mode) => {
    setLastMode(mode);
    setShowModal(true);
  };

  const handleSubmitNotes = () => {
    saveEntry();
    setNotes("");
    setShowModal(false);
  };

  return (
    <>
      <PomodoroTimer onSessionComplete={handleSessionComplete} />

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              className="w-full max-w-md rounded-2xl bg-white p-4 shadow-lg dark:bg-dark-100"
            >
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-50">
                Session reflection
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                What did you accomplish during this {lastMode} session? Any
                blockers or notes for next time?
              </p>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-3 w-full rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-900 focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-300 dark:border-dark-200 dark:bg-dark-50 dark:text-gray-50"
              />
              <div className="mt-3 flex justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-2xl border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-50 dark:border-dark-200 dark:bg-dark-100 dark:text-gray-200 dark:hover:bg-dark-50"
                >
                  Skip
                </button>
                <button
                  type="button"
                  onClick={handleSubmitNotes}
                  className="rounded-2xl bg-primary-500 px-3 py-1.5 text-xs font-medium text-white shadow-md hover:bg-primary-600 dark:bg-primary-400 dark:hover:bg-primary-300"
                >
                  Save reflection
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default PomodoroWithJournal;