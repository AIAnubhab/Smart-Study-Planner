// src/pages/LandingPage.jsx

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  BrainCircuit,
} from "lucide-react";

function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-500/30 blur-[130px]" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/30 blur-[130px]" />

        <div className="absolute left-[40%] top-[20%] h-[300px] w-[300px] rounded-full bg-fuchsia-500/20 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* NAVBAR */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur-2xl">
            <Sparkles className="h-5 w-5 text-cyan-300" />
          </div>

          <div>
            <h1 className="text-lg font-black tracking-wide">
              StudyOS
            </h1>

            <p className="text-[11px] text-slate-400">
              Smart Study Workspace
            </p>
          </div>
        </div>

        <Link
          to="/dashboard"
          className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm backdrop-blur-xl transition hover:bg-white/10"
        >
          Dashboard
        </Link>
      </header>

      {/* HERO */}
      <main className="mx-auto flex min-h-[85vh] max-w-7xl items-center px-6">
        <div className="grid w-full items-center gap-20 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs font-medium text-cyan-200 backdrop-blur-xl">
              <BrainCircuit className="h-3 w-3" />
              AI Powered Productivity
            </div>

            <h1 className="mt-6 text-5xl font-black leading-[1.05] md:text-7xl">
              Your
              <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                {" "}
                smart
              </span>
              <br />
              study system.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
              Organize study tasks, track goals, manage focus
              sessions and use AI tools inside one beautiful
              workspace designed for students.
            </p>

            {/* FEATURES */}
            <div className="mt-8 space-y-4">
              <Feature text="AI study assistant & smart planning" />
              <Feature text="Task management & study calendar" />
              <Feature text="Pomodoro focus & analytics tracking" />
            </div>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/dashboard"
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-500 px-7 py-4 text-sm font-bold shadow-2xl shadow-cyan-500/20 transition hover:scale-[1.03]"
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>

              <p className="text-sm text-slate-500">
                No login required
              </p>
            </div>
          </motion.div>

          {/* RIGHT UI PREVIEW */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-r from-violet-500/20 to-cyan-500/20 blur-3xl" />

            {/* Main Glass UI */}
            <div className="relative rounded-[40px] border border-white/10 bg-white/5 p-6 shadow-[0_0_80px_rgba(0,0,0,0.45)] backdrop-blur-3xl">
              {/* TOP BAR */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">
                    AI Study Assistant
                  </p>

                  <h2 className="mt-1 text-xl font-bold">
                    Smart Learning
                  </h2>
                </div>

                <div className="rounded-2xl bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-200">
                  Online
                </div>
              </div>

              {/* CHAT */}
              <div className="mt-6 space-y-4">
                <ChatBubble
                  type="user"
                  text="Create a 7-day DSA revision timetable"
                />

                <ChatBubble
                  type="ai"
                  text="Done ✨ I created a balanced study routine with revision and mock tests."
                />

                <ChatBubble
                  type="user"
                  text="Summarize Operating System notes"
                />

                <ChatBubble
                  type="ai"
                  text="Generating short notes with important concepts and interview questions..."
                />
              </div>

              {/* INPUT */}
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-3 backdrop-blur-xl">
                <input
                  type="text"
                  placeholder="Ask your AI assistant..."
                  className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
                />

                <button className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-2 text-sm font-semibold">
                  Send
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

/* FEATURE */

function Feature({ text }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15">
        <CheckCircle2 className="h-4 w-4 text-emerald-300" />
      </div>

      <p className="text-sm text-slate-300">
        {text}
      </p>
    </div>
  );
}

/* CHAT */

function ChatBubble({ text, type }) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-relaxed ${
        type === "user"
          ? "ml-auto bg-gradient-to-r from-cyan-500 to-violet-500 text-white"
          : "border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl"
      }`}
    >
      {text}
    </motion.div>
  );
}

export default LandingPage;