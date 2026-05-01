// src/components/assistant/AssistantChatWindow.jsx
import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, Sparkles } from "lucide-react";
import AssistantMessageBubble from "./AssistantMessageBubble.jsx";
import AssistantPromptSuggestions from "./AssistantPromptSuggestions.jsx";
import { useChatHistory } from "../../context/ChatHistoryContext.jsx";
import { generateGeminiResponse } from "../../services/geminiService.js";

const windowVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 40, scale: 0.95 },
};

function AssistantChatWindow({ open, onClose }) {
  const { messages, addMessage, clearChat } = useChatHistory();
  const [input, setInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, submitting, scrollToBottom]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || submitting) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      createdAt: new Date().toISOString(),
    };
    addMessage(userMessage);
    setInput("");
    setSubmitting(true);
    setError("");

    try {
      const responseText = await generateGeminiResponse(
        userMessage.content,
        messages
      );
      const assistantMessage = {
        id: `${Date.now().toString()}-assistant`,
        role: "assistant",
        content: responseText,
        createdAt: new Date().toISOString(),
      };
      addMessage(assistantMessage);
    } catch (err) {
      setError(err.message || "Failed to contact AI assistant.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSuggestionSelect = (prompt) => {
    setInput(prompt);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex items-end justify-end bg-black/10 backdrop-blur-sm sm:items-center sm:justify-center"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={windowVariants}
          transition={{ duration: 0.2 }}
        >
          <div className="mx-4 mb-20 w-full max-w-xl sm:mb-0">
            <div className="glass rounded-2xl border border-white/10 shadow-lg dark:border-dark-300">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 dark:border-dark-200">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500/10 text-primary-500">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-50">
                      AI Study Assistant
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Ask questions, get explanations, or plan your study.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={clearChat}
                    className="rounded-full px-2 py-1 text-xs text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-dark-200"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-dark-200 dark:hover:text-gray-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex h-[420px] flex-col">
                <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
                  {messages.length === 0 && (
                    <div className="mt-6 rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center text-sm text-gray-500 dark:border-dark-200 dark:bg-dark-100 dark:text-gray-400">
                      <p className="font-medium text-gray-700 dark:text-gray-200">
                        Start a conversation
                      </p>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Ask for explanations, quiz questions, coding help, or
                        study plans tailored to your goals.
                      </p>
                    </div>
                  )}

                  {messages.map((m) => (
                    <AssistantMessageBubble key={m.id} message={m} />
                  ))}

                  {submitting && (
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      <span>Assistant is thinking…</span>
                    </div>
                  )}

                  {error && (
                    <p className="mt-2 text-xs text-red-500">{error}</p>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                <div className="border-t border-gray-100 px-4 py-3 text-xs text-gray-500 dark:border-dark-200 dark:text-gray-400">
                  <AssistantPromptSuggestions
                    onSelect={handleSuggestionSelect}
                  />
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="border-t border-gray-100 px-3 py-2 dark:border-dark-200"
                >
                  <div className="flex items-end gap-2">
                    <textarea
                      rows={1}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask about any topic, concept, or study plan…"
                      className="max-h-24 min-h-[44px] flex-1 resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 shadow-inner focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-300 dark:border-dark-200 dark:bg-dark-100 dark:text-gray-50"
                    />
                    <button
                      type="submit"
                      disabled={submitting || !input.trim()}
                      className="mb-1 flex h-10 items-center rounded-xl bg-primary-500 px-4 text-sm font-medium text-white shadow-lg transition hover:bg-primary-600 disabled:cursor-not-allowed disabled:bg-primary-300 dark:bg-primary-400 dark:hover:bg-primary-300"
                    >
                      {submitting ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending
                        </span>
                      ) : (
                        "Send"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AssistantChatWindow;