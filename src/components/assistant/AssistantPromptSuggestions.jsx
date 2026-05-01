// src/components/assistant/AssistantPromptSuggestions.jsx
import React from "react";
import { motion } from "framer-motion";

const suggestions = [
  "Explain the concept of time complexity with simple examples.",
  "Create a 30‑minute quiz on data structures.",
  "Help me plan a 3‑hour study session for my exams.",
  "Explain recursion like I am 15 years old.",
];

function AssistantPromptSuggestions({ onSelect }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
        Quick prompts
      </p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <motion.button
            key={s}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(s)}
            className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700 shadow-sm transition hover:bg-gray-200 dark:bg-dark-200 dark:text-gray-200 dark:hover:bg-dark-100"
          >
            {s}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default React.memo(AssistantPromptSuggestions);
