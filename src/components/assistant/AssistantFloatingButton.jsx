// src/components/assistant/AssistantFloatingButton.jsx
import React from "react";
import { MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function AssistantFloatingButton({ open, onToggle }) {
  return (
    <AnimatePresence>
      {!open && (
        <motion.button
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          onClick={onToggle}
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-300 dark:bg-primary-400 dark:hover:bg-primary-300"
          aria-label="Open AI study assistant"
        >
          <MessageCircle className="h-6 w-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default React.memo(AssistantFloatingButton);