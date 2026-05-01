// src/pages/DashboardPage.jsx

import React, { useMemo, useState } from "react";
import dayjs from "dayjs";
import { motion } from "framer-motion";

import {
  Flame,
  Target,
  Clock3,
  Award,
  Sparkles,
  Brain,
  Search,
  ExternalLink,
  TrendingUp,
  CheckCircle2,
  BookOpen,
  Zap,
  CalendarDays,
  BarChart3,
} from "lucide-react";

import { useStreak } from "../context/StreakContext.jsx";
import { useFocusGoal } from "../context/FocusGoalContext.jsx";
import { usePomodoro } from "../context/PomodoroContext.jsx";
import { usePriorityTask } from "../context/PriorityTaskContext.jsx";
import { useTasks } from "../context/TaskContext.jsx";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

function DashboardPage() {
  const { currentStreak } = useStreak();

  const { todayProgress, dailyGoalMinutes, completionRatio } =
    useFocusGoal();

  const { totalSessionsToday } = usePomodoro();

  const { priorityTask } = usePriorityTask();

  const { tasks } = useTasks();

  const [wikiTopic, setWikiTopic] = useState("");
  const [wikiSummary, setWikiSummary] = useState(null);
  const [wikiLoading, setWikiLoading] = useState(false);
  const [wikiError, setWikiError] = useState("");

  const now = dayjs();

  const greeting =
    now.hour() < 12
      ? "Good Morning"
      : now.hour() < 18
      ? "Good Afternoon"
      : "Good Evening";

  const completedTasks = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks]
  );

  const pendingTasks = tasks.length - completedTasks;

  const productivity =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  const handleWikiFetch = async () => {
    if (!wikiTopic.trim()) return;

    setWikiLoading(true);
    setWikiError("");
    setWikiSummary(null);

    try {
      const title = encodeURIComponent(wikiTopic.trim());

      const response = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${title}`
      );

      if (!response.ok) {
        throw new Error("Topic not found");
      }

      const data = await response.json();

      setWikiSummary(data);
    } catch (error) {
      setWikiError("No Wikipedia article found.");
    } finally {
      setWikiLoading(false);
    }
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
      className="relative z-10 min-h-screen overflow-hidden text-white"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-violet-500/20 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/20 blur-[120px]" />

        <div className="absolute left-1/2 top-1/3 h-[300px] w-[300px] rounded-full bg-fuchsia-500/10 blur-[100px]" />
      </div>

      <div className="space-y-8 p-4 md:p-8">

        {/* HEADER */}
        <motion.div
          variants={fadeUp}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
        >
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-500/20 blur-[80px]" />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet-300">
                {now.format("dddd, DD MMMM YYYY")}
              </p>

              <h1 className="text-4xl font-black leading-tight md:text-6xl">
                {greeting},{" "}
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  Anubhab 👋
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                Track your study goals, manage tasks, improve focus,
                and boost productivity with your smart dashboard 🚀
              </p>
            </div>

            {/* PRODUCTIVITY RING */}
            <div className="flex items-center justify-center">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-white/10 bg-black/30 backdrop-blur-xl">

                <div
                  className="absolute inset-3 rounded-full border-8 border-violet-500/30"
                  style={{
                    borderTopColor: "#8b5cf6",
                    borderRightColor: "#06b6d4",
                    transform: `rotate(${productivity * 3.6}deg)`,
                    transition: "all 0.6s ease",
                  }}
                />

                <div className="text-center">
                  <p className="text-5xl font-black">
                    {productivity}%
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    Productivity
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* STATS */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

          <StatsCard
            title="Daily Streak"
            value={`${currentStreak}`}
            subtitle="Keep studying daily"
            icon={<Flame className="h-6 w-6 text-orange-400" />}
            glow="from-orange-500/20 to-red-500/20"
          />

          <StatsCard
            title="Focus Minutes"
            value={`${todayProgress}`}
            subtitle={`${dailyGoalMinutes} min goal`}
            icon={<Target className="h-6 w-6 text-violet-400" />}
            progress={completionRatio * 100}
            glow="from-violet-500/20 to-fuchsia-500/20"
          />

          <StatsCard
            title="Pomodoro Sessions"
            value={`${totalSessionsToday}`}
            subtitle="Today's focus sessions"
            icon={<Clock3 className="h-6 w-6 text-cyan-400" />}
            glow="from-cyan-500/20 to-blue-500/20"
          />

          <StatsCard
            title="Completed Tasks"
            value={`${completedTasks}`}
            subtitle={`${pendingTasks} pending`}
            icon={<Award className="h-6 w-6 text-yellow-400" />}
            glow="from-yellow-500/20 to-orange-500/20"
          />
        </div>

        {/* MAIN GRID */}
        <div className="grid gap-6 xl:grid-cols-3">

          {/* LEFT */}
          <div className="space-y-6 xl:col-span-2">

            {/* PRIORITY TASK */}
            <motion.div
              variants={fadeUp}
              className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-2xl"
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-violet-500/20 blur-[70px]" />

              <div className="relative z-10">

                <div className="flex items-center gap-4">

                  <div className="rounded-3xl bg-violet-500/20 p-4">
                    <Zap className="h-7 w-7 text-violet-300" />
                  </div>

                  <div>
                    <h2 className="text-3xl font-black">
                      Priority Task
                    </h2>

                    <p className="mt-1 text-slate-400">
                      Your most important task today 🎯
                    </p>
                  </div>
                </div>

                <div className="mt-8 rounded-[28px] border border-violet-500/20 bg-black/20 p-6">

                  {priorityTask ? (
                    <>
                      <h3 className="text-2xl font-bold">
                        {priorityTask.title}
                      </h3>

                      {priorityTask.description && (
                        <p className="mt-3 text-slate-300">
                          {priorityTask.description}
                        </p>
                      )}

                      {priorityTask.dueDate && (
                        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-4 py-2 text-sm text-violet-300">

                          <CalendarDays className="h-4 w-4" />

                          {dayjs(priorityTask.dueDate).format(
                            "DD MMM YYYY"
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex min-h-[180px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 text-center">

                      <Sparkles className="mb-4 h-12 w-12 text-violet-400" />

                      <p className="max-w-sm text-slate-400">
                        No priority task selected yet.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* QUICK ACTIONS */}
            <motion.div
              variants={fadeUp}
              className="rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-2xl"
            >
              <div className="mb-7 flex items-center gap-4">

                <div className="rounded-3xl bg-cyan-500/20 p-4">
                  <TrendingUp className="h-7 w-7 text-cyan-300" />
                </div>

                <div>
                  <h2 className="text-3xl font-black">
                    Quick Actions
                  </h2>

                  <p className="mt-1 text-slate-400">
                    Speed up your workflow ⚡
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">

                <QuickAction
                  icon={<Clock3 className="h-5 w-5" />}
                  title="Start Pomodoro"
                  desc="Begin focus session"
                />

                <QuickAction
                  icon={<BookOpen className="h-5 w-5" />}
                  title="Study Notes"
                  desc="Open revision notes"
                />

                <QuickAction
                  icon={<CalendarDays className="h-5 w-5" />}
                  title="Calendar"
                  desc="Manage deadlines"
                />

                <QuickAction
                  icon={<BarChart3 className="h-5 w-5" />}
                  title="Analytics"
                  desc="Track performance"
                />
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* WIKI */}
            <motion.div
              variants={fadeUp}
              className="relative overflow-hidden rounded-[30px] border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 p-7 backdrop-blur-2xl"
            >
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-500/20 blur-[90px]" />

              <div className="relative z-10">

                <div className="mb-7 flex items-center gap-4">

                  <div className="rounded-3xl bg-cyan-500/20 p-4">
                    <Brain className="h-7 w-7 text-cyan-300" />
                  </div>

                  <div>
                    <h2 className="text-3xl font-black">
                      Smart Wiki
                    </h2>

                    <p className="mt-1 text-slate-300">
                      Instant learning assistant 🤖
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">

                  <div className="relative flex-1">

                    <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                    <input
                      type="text"
                      value={wikiTopic}
                      onChange={(e) =>
                        setWikiTopic(e.target.value)
                      }
                      onKeyDown={(e) =>
                        e.key === "Enter" &&
                        handleWikiFetch()
                      }
                      placeholder="Search any topic..."
                      className="w-full rounded-2xl border border-white/10 bg-black/30 py-4 pl-11 pr-4 text-sm text-white outline-none transition focus:border-cyan-400"
                    />
                  </div>

                  <button
                    onClick={handleWikiFetch}
                    disabled={
                      wikiLoading || !wikiTopic.trim()
                    }
                    className="rounded-2xl bg-gradient-to-r from-cyan-500 to-violet-500 px-5 font-semibold transition hover:scale-105 disabled:opacity-50"
                  >
                    {wikiLoading ? "..." : "Search"}
                  </button>
                </div>

                {wikiError && (
                  <div className="mt-5 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                    {wikiError}
                  </div>
                )}

                {wikiSummary && !wikiError && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-black/20"
                  >
                    {wikiSummary.thumbnail?.source && (
                      <img
                        src={
                          wikiSummary.thumbnail.source
                        }
                        alt={wikiSummary.title}
                        className="h-52 w-full object-cover"
                      />
                    )}

                    <div className="p-5">

                      <div className="flex items-start justify-between gap-4">

                        <h3 className="text-2xl font-bold">
                          {wikiSummary.title}
                        </h3>

                        <CheckCircle2 className="h-6 w-6 text-green-400" />
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300">
                        {wikiSummary.extract}
                      </p>

                      {wikiSummary.content_urls
                        ?.desktop?.page && (
                        <a
                          href={
                            wikiSummary.content_urls
                              .desktop.page
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex items-center gap-2 rounded-full bg-cyan-500/20 px-4 py-2 text-sm text-cyan-300 transition hover:bg-cyan-500/30"
                        >
                          Read Full Article
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatsCard({
  title,
  value,
  subtitle,
  icon,
  progress,
  glow,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
      }}
      className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br ${glow} bg-white/5 p-6 backdrop-blur-2xl`}
    >
      <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-white/5 blur-[50px]" />

      <div className="relative z-10">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-sm text-slate-400">
              {title}
            </p>

            <h3 className="mt-4 text-4xl font-black">
              {value}
            </h3>
          </div>

          <div className="rounded-2xl bg-white/10 p-4">
            {icon}
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-400">
          {subtitle}
        </p>

        {progress >= 0 && (
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-700"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function QuickAction({
  icon,
  title,
  desc,
}) {
  return (
    <motion.button
      whileHover={{
        scale: 1.03,
        y: -3,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className="group rounded-[24px] border border-white/10 bg-black/20 p-5 text-left transition hover:border-violet-500/40 hover:bg-violet-500/10"
    >
      <div className="mb-4 inline-flex rounded-2xl bg-white/10 p-3 text-violet-300 transition group-hover:bg-violet-500/20">
        {icon}
      </div>

      <h3 className="text-lg font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        {desc}
      </p>
    </motion.button>
  );
}

export default DashboardPage;