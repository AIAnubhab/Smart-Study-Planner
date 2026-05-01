// src/pages/AssistantPage.jsx

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Send,
  Sparkles,
  Brain,
  RefreshCw,
  BookOpen,
  Lightbulb,
  ClipboardList,
} from "lucide-react";

// Importing the service we configured
import { getTopicSummary } from "../services/llmService";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function AssistantPage() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAskAI = async (e) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError("");
    setResponse("");

    try {
      const result = await getTopicSummary(query);
      setResponse(result);
    } catch (err) {
      console.error("Assistant error:", err);
      setError(
        "I'm having trouble connecting right now: " +
          (err.message || "Unknown error. Check console.")
      );
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "Explain Quantum Physics simply",
    "How to manage study time?",
    "Summarize React Hooks",
    "Key events of World War II",
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* HEADER */}
        <header className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex p-4 rounded-full bg-violet-500/20 border border-violet-500/30 mb-2"
          >
            <Bot className="h-10 w-10 text-violet-400" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Smart Study AI
          </h1>
          <p className="text-slate-400 text-lg">
            Your personal AI tutor for instant summaries and study help.
          </p>
        </header>

        {/* INPUT AREA */}
        <section className="relative">
          <form onSubmit={handleAskAI} className="relative group">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What do you want to learn about today?"
              className="w-full bg-white/5 border border-white/10 rounded-[24px] py-6 pl-8 pr-20 text-lg outline-none focus:border-violet-500/50 transition-all backdrop-blur-xl shadow-2xl"
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-4 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-600 hover:scale-105 transition-transform disabled:opacity-50"
            >
              {isLoading ? (
                <RefreshCw className="animate-spin h-6 w-6" />
              ) : (
                <Send className="h-6 w-6" />
              )}
            </button>
          </form>

          {/* SUGGESTIONS */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setQuery(item);
                }}
                className="px-4 py-2 rounded-full border border-white/5 bg-white/5 text-sm text-slate-300 hover:bg-violet-500/10 hover:border-violet-500/30 transition-all"
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* RESPONSE AREA */}
        <AnimatePresence mode="wait">
          {(response || isLoading || error) && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
            >
              <div className="absolute top-0 right-0 p-6 opacity-20">
                <Brain className="h-20 w-20 text-violet-400" />
              </div>

              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-10 space-y-4">
                  <div className="h-12 w-12 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" />
                  <p className="text-violet-300 animate-pulse">Thinking...</p>
                </div>
              ) : error ? (
                <div className="text-red-400 text-center py-4">{error}</div>
              ) : (
                <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3 text-violet-400">
                    <Sparkles className="h-5 w-5" />
                    <span className="font-bold uppercase tracking-widest text-xs">
                      AI Response
                    </span>
                  </div>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-xl leading-relaxed text-slate-200">
                      {response}
                    </p>
                  </div>

                  {/* UTILITY BUTTONS */}
                  <div className="pt-6 border-t border-white/10 flex gap-4">
                    <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                      <ClipboardList className="h-4 w-4" /> Copy Notes
                    </button>
                    <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                      <BookOpen className="h-4 w-4" /> Create Flashcard
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* FEATURES GRID */}
        {!response && !isLoading && (
          <div className="grid md:grid-cols-3 gap-6 pt-10">
            <FeatureCard
              icon={<Brain className="text-cyan-400" />}
              title="Smart Analysis"
              desc="Deep dives into any academic topic instantly."
            />
            <FeatureCard
              icon={<Lightbulb className="text-yellow-400" />}
              title="Simple Concepts"
              desc="Breaks down complex jargon into plain English."
            />
            <FeatureCard
              icon={<ClipboardList className="text-violet-400" />}
              title="Study Ready"
              desc="Generates summaries perfect for revision notes."
            />
          </div>
        )}
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-6 rounded-3xl border border-white/5 bg-white/5 space-y-3">
      <div className="p-3 bg-white/5 w-fit rounded-2xl">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}

export default AssistantPage;