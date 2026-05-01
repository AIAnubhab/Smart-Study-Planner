// src/pages/AssistantPage.jsx

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, Sparkles, BookOpen, Brain } from "lucide-react";

function AssistantPage() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔑 For testing: put your fake/real key here
  const GEMINI_API_KEY = "AIzaSyDI2Z63444GnVBdK3AVNdLKr9ihX3IxXzc"; // <-- replace this string

  const handleAsk = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setAnswer("");

    try {
      if (!GEMINI_API_KEY || GEMINI_API_KEY.length < 10) {
        throw new Error("API key missing or invalid in AssistantPage.");
      }

      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" +
          GEMINI_API_KEY,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text:
                      "You are a friendly study assistant for a college student in India. " +
                      "Explain concepts in simple language, with short examples and step-by-step thinking.\n\n" +
                      "User question: " +
                      prompt,
                  },
                ],
              },
            ],
          }),
        }
      );

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        console.error("Gemini error:", errData);
        throw new Error(errData.error?.message || "Request failed");
      }

      const data = await res.json();

      const text =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response text from Gemini.";

      setAnswer(text);
    } catch (err) {
      console.error(err);
      setAnswer(
        "Error calling Gemini API: " +
          (err.message || "Unknown error. Check console.")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pb-10 text-slate-50"
    >
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-3xl bg-violet-500/20 p-4 shadow-lg shadow-violet-500/20">
            <MessageCircle className="h-7 w-7 text-violet-400" />
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-4xl font-black text-transparent">
              AI Study Assistant
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Ask doubts or create smart study plans using your Gemini API key.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <MiniStat
            icon={BookOpen}
            label="Helps with"
            value="Any subject"
            desc="DSA, DBMS, OS, Math"
          />
          <MiniStat
            icon={Brain}
            label="Answer style"
            value="Simple"
            desc="Student-friendly"
          />
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* LEFT: Input + Answer */}
        <div className="space-y-4 lg:col-span-2">
          {/* INPUT CARD */}
          <motion.div
            whileHover={{ y: -3 }}
            className="rounded-[32px] border border-white/10 bg-[#0b1120]/80 p-5 backdrop-blur-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-violet-300" />
                <h2 className="text-lg font-semibold">Ask your question</h2>
              </div>
              <p className="text-xs text-slate-500">
                Example: “Create a 2-hour DSA revision plan for today”
              </p>
            </div>

            <textarea
              className="min-h-[120px] w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:bg-black/20"
              placeholder="Write your question here..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            <div className="mt-3 flex justify-end">
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.02 }}
                onClick={handleAsk}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {loading ? "Thinking..." : "Ask Assistant"}
              </motion.button>
            </div>
          </motion.div>

          {/* ANSWER CARD */}
          <motion.div
            key={answer ? "answer" : "empty"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[32px] border border-white/10 bg-[#020617]/80 p-5 text-sm leading-relaxed text-slate-100 backdrop-blur-2xl"
          >
            {answer ? (
              <div className="space-y-2 whitespace-pre-line">{answer}</div>
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center text-slate-400">
                <MessageCircle className="mb-3 h-8 w-8 text-slate-500" />
                <p className="text-sm">Start by asking something like:</p>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  “Create a 2-hour DSA revision plan for today”
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* RIGHT: Tips / Suggestions */}
        <div className="space-y-4">
          <motion.div
            whileHover={{ y: -3 }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur-2xl"
          >
            <h2 className="mb-3 text-lg font-semibold">Good questions to try</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• Make a 7‑day plan to revise DBMS before exams.</li>
              <li>• Explain quicksort vs merge sort in simple words.</li>
              <li>• Give 5 important topics for class 12 physics boards.</li>
              <li>• Help me revise OS deadlocks in 30 minutes.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function MiniStat({ icon: Icon, label, value, desc }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-violet-500/20 p-2">
          <Icon className="h-5 w-5 text-violet-300" />
        </div>
        <div>
          <p className="text-xs text-slate-400">{label}</p>
          <p className="text-sm font-semibold text-slate-50">{value}</p>
          {desc && <p className="text-[11px] text-slate-500">{desc}</p>}
        </div>
      </div>
    </div>
  );
}

export default AssistantPage;