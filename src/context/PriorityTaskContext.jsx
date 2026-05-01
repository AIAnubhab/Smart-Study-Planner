// src/context/PriorityTaskContext.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const PriorityTaskContext = createContext(null);

export function PriorityTaskProvider({ children }) {
  const [priorityTask, setPriorityTaskState] = useState(null);

  // Load from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("priority-task");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // basic check: must at least have an id and title
        if (parsed && parsed.id && parsed.title) {
          setPriorityTaskState(parsed);
        }
      } catch {
        // ignore parse error
      }
    }
  }, []);

  // Save to localStorage whenever priorityTask changes
  useEffect(() => {
    if (priorityTask) {
      localStorage.setItem("priority-task", JSON.stringify(priorityTask));
    } else {
      localStorage.removeItem("priority-task");
    }
  }, [priorityTask]);

  // Public API
  const setPriorityTask = (task) => {
    // expects a full task object from TaskContext
    if (task && task.id) {
      setPriorityTaskState(task);
    }
  };

  const clearPriorityTask = () => {
    setPriorityTaskState(null);
  };

  const value = { priorityTask, setPriorityTask, clearPriorityTask };

  return (
    <PriorityTaskContext.Provider value={value}>
      {children}
    </PriorityTaskContext.Provider>
  );
}

export function usePriorityTask() {
  const ctx = useContext(PriorityTaskContext);
  if (!ctx) {
    throw new Error(
      "usePriorityTask must be used within PriorityTaskProvider"
    );
  }
  return ctx;
}