// src/context/SubjectContext.jsx
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
  useCallback,
} from "react";

const STORAGE_KEY_SUBJECTS = "ssp-subjects";

const SubjectContext = createContext();

export function SubjectProvider({ children }) {
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY_SUBJECTS);
    if (raw) {
      try {
        setSubjects(JSON.parse(raw));
      } catch {
        setSubjects([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SUBJECTS, JSON.stringify(subjects));
  }, [subjects]);

  const createSubject = useCallback((data) => {
    const now = Date.now();
    const newSubject = {
      id: now.toString(),
      name: "",
      color: "indigo",
      totalStudyMinutes: 0,
      completedTasks: 0,
      totalTasks: 0,
      createdAt: now,
      updatedAt: now,
      ...data,
    };
    setSubjects((prev) => [...prev, newSubject]);
    return newSubject;
  }, []);

  const updateSubject = useCallback((id, data) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              ...data,
              updatedAt: Date.now(),
            }
          : s
      )
    );
  }, []);

  const deleteSubject = useCallback((id) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      subjects,
      createSubject,
      updateSubject,
      deleteSubject,
    }),
    [subjects, createSubject, updateSubject, deleteSubject]
  );

  return (
    <SubjectContext.Provider value={value}>
      {children}
    </SubjectContext.Provider>
  );
}

export function useSubjects() {
  const ctx = useContext(SubjectContext);
  if (!ctx) {
    throw new Error("useSubjects must be used within SubjectProvider");
  }
  return ctx;
}