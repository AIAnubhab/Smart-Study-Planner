// src/pages/SettingsPage.jsx

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  Sun,
  Moon,
  RotateCcw,
  Target,
  Sparkles,
  Flame,
  CheckCircle2,
  Palette,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext.jsx";
import { useFocusGoal } from "../context/FocusGoalContext.jsx";
import { useStreak } from "../context/StreakContext.jsx";

const container = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
    },
  },
};

function SettingsPage() {
  const { darkMode, toggleTheme } = useTheme();

  const {
    dailyGoalMinutes,
    setDailyGoalMinutes,
    resetTodayProgress,
  } = useFocusGoal();

  const { resetStreak } = useStreak();

  const [goalInput, setGoalInput] = useState(dailyGoalMinutes);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setGoalInput(dailyGoalMinutes);
  }, [dailyGoalMinutes]);

  const handleGoalSave = (e) => {
    e.preventDefault();

    const value = Number(goalInput);

    if (!value || value < 15) {
      alert("Goal must be at least 15 minutes");
      return;
    }

    setDailyGoalMinutes(value);

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="
      relative
      min-h-screen
      overflow-hidden
      bg-gradient-to-br
      from-zinc-100
      via-slate-100
      to-gray-200
      dark:from-[#0f172a]
      dark:via-[#111827]
      dark:to-black
      px-4
      py-6
      sm:px-6
      lg:px-8
      transition-all
      duration-500
      "
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      </div>

      {/* Header */}
      <motion.div
        variants={item}
        className="
        relative
        mb-6
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/60
        dark:bg-zinc-900/70
        backdrop-blur-2xl
        p-6
        shadow-[0_8px_30px_rgb(0,0,0,0.12)]
        dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]
        "
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              Smart Customization
            </div>

            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
              Settings Dashboard
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Personalize your productivity dashboard, appearance, and focus
              goals with a modern premium interface.
            </p>
          </div>

          <div className="hidden rounded-3xl bg-gradient-to-br from-violet-600 to-blue-600 p-4 shadow-2xl md:block">
            <Palette className="h-8 w-8 text-white" />
          </div>
        </div>
      </motion.div>

      {/* Cards */}
      <motion.div
        variants={container}
        className="grid gap-5 lg:grid-cols-3"
      >
        {/* Theme Card */}
        <motion.section
          variants={item}
          whileHover={{
            y: -5,
          }}
          className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/60
          dark:bg-zinc-900/70
          backdrop-blur-2xl
          p-5
          shadow-[0_8px_30px_rgb(0,0,0,0.12)]
          dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]
          transition-all
          duration-300
          "
        >
          <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-yellow-400/20 blur-3xl" />

          <div className="relative z-10">
            <div
              className="
              mb-4
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-yellow-400
              to-orange-500
              text-white
              shadow-xl
              "
            >
              {darkMode ? (
                <Moon className="h-7 w-7" />
              ) : (
                <Sun className="h-7 w-7" />
              )}
            </div>

            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
              Appearance
            </h2>

            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Toggle between stunning dark and light themes.
            </p>

            <button
              onClick={toggleTheme}
              className="
              mt-6
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-violet-600
              via-indigo-600
              to-blue-600
              px-4
              py-3
              text-sm
              font-semibold
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:scale-[1.03]
              hover:shadow-2xl
              active:scale-[0.98]
              "
            >
              {darkMode ? "Switch to Light Mode ☀️" : "Switch to Dark Mode 🌙"}
            </button>
          </div>
        </motion.section>

        {/* Goal Card */}
        <motion.section
          variants={item}
          whileHover={{
            y: -5,
          }}
          className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/60
          dark:bg-zinc-900/70
          backdrop-blur-2xl
          p-5
          shadow-[0_8px_30px_rgb(0,0,0,0.12)]
          dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]
          transition-all
          duration-300
          "
        >
          <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="relative z-10">
            <div
              className="
              mb-4
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-cyan-500
              to-blue-600
              text-white
              shadow-xl
              "
            >
              <Target className="h-7 w-7" />
            </div>

            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
              Daily Focus Goal
            </h2>

            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Set your daily study target and stay productive.
            </p>

            <form
              onSubmit={handleGoalSave}
              className="mt-6 space-y-4"
            >
              <div>
                <label className="mb-2 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Goal Minutes
                </label>

                <input
                  type="number"
                  min="15"
                  step="15"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  placeholder="120"
                  className="
                  w-full
                  rounded-2xl
                  border
                  border-zinc-300
                  bg-white/70
                  dark:bg-zinc-800
                  px-4
                  py-3
                  text-sm
                  text-zinc-900
                  dark:text-white
                  outline-none
                  transition-all
                  focus:border-violet-500
                  focus:ring-2
                  focus:ring-violet-400/40
                  dark:border-zinc-700
                  "
                />
              </div>

              <button
                type="submit"
                className="
                w-full
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
                px-4
                py-3
                text-sm
                font-semibold
                text-white
                shadow-lg
                transition-all
                duration-300
                hover:scale-[1.03]
                hover:shadow-2xl
                active:scale-[0.98]
                "
              >
                Save Goal
              </button>

              {saved && (
                <div className="flex items-center gap-2 text-sm font-medium text-green-500">
                  <CheckCircle2 className="h-4 w-4" />
                  Goal updated successfully
                </div>
              )}
            </form>

            <button
              onClick={resetTodayProgress}
              className="
              mt-4
              w-full
              rounded-2xl
              border
              border-zinc-300
              dark:border-zinc-700
              bg-white/60
              dark:bg-zinc-800
              px-4
              py-3
              text-sm
              font-medium
              text-zinc-700
              dark:text-zinc-200
              transition-all
              duration-300
              hover:bg-zinc-100
              dark:hover:bg-zinc-700
              "
            >
              Reset Today's Progress
            </button>
          </div>
        </motion.section>

        {/* Streak Card */}
        <motion.section
          variants={item}
          whileHover={{
            y: -5,
          }}
          className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/60
          dark:bg-zinc-900/70
          backdrop-blur-2xl
          p-5
          shadow-[0_8px_30px_rgb(0,0,0,0.12)]
          dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)]
          transition-all
          duration-300
          "
        >
          <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative z-10">
            <div
              className="
              mb-4
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-orange-500
              to-red-600
              text-white
              shadow-xl
              "
            >
              <Flame className="h-7 w-7" />
            </div>

            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
              Streak & Motivation
            </h2>

            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Restart your streak and begin your productivity journey again.
            </p>

            <button
              onClick={resetStreak}
              className="
              mt-6
              w-full
              rounded-2xl
              bg-gradient-to-r
              from-orange-500
              to-red-600
              px-4
              py-3
              text-sm
              font-semibold
              text-white
              shadow-lg
              transition-all
              duration-300
              hover:scale-[1.03]
              hover:shadow-2xl
              active:scale-[0.98]
              "
            >
              Reset Streak
            </button>

            <div
              className="
              mt-5
              rounded-2xl
              border
              border-orange-200
              bg-orange-50
              dark:border-orange-500/20
              dark:bg-orange-500/10
              p-4
              "
            >
              <p className="text-xs leading-relaxed text-orange-700 dark:text-orange-300">
                🚀 Consistency beats intensity. Study a little every day instead
                of studying a lot once in a while.
              </p>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </motion.div>
  );
}

export default SettingsPage;