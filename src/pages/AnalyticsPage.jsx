// src/pages/AnalyticsPage.jsx

import React, { useMemo } from "react";

import { motion } from "framer-motion";

import {
  CheckCircle2,
  Clock3,
  Target,
  Trophy,
  Flame,
  Activity,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

import { useTasks } from "../context/TaskContext.jsx";

function AnalyticsPage() {
  const { tasks } = useTasks();

  // MAIN STATS
  const stats = useMemo(() => {
    const total = tasks.length;

    const completed =
      tasks.filter(
        (task) => task.completed
      ).length;

    const pending =
      total - completed;

    const highPriority =
      tasks.filter(
        (task) =>
          task.priority === "High"
      ).length;

    const mediumPriority =
      tasks.filter(
        (task) =>
          task.priority === "Medium"
      ).length;

    const lowPriority =
      tasks.filter(
        (task) =>
          task.priority === "Low"
      ).length;

    const completionRate =
      total > 0
        ? Math.round(
            (completed / total) *
              100
          )
        : 0;

    return {
      total,
      completed,
      pending,
      highPriority,
      mediumPriority,
      lowPriority,
      completionRate,
    };
  }, [tasks]);

  // PIE CHART
  const pieData = [
    {
      name: "Completed",
      value: stats.completed,
      color: "#22c55e",
    },

    {
      name: "Pending",
      value: stats.pending,
      color: "#8b5cf6",
    },
  ];

  // PRIORITY BAR
  const priorityData = [
    {
      name: "High",
      tasks: stats.highPriority,
    },

    {
      name: "Medium",
      tasks: stats.mediumPriority,
    },

    {
      name: "Low",
      tasks: stats.lowPriority,
    },
  ];

  // WEEKLY MOCK DATA
  const productivityData = [
    {
      day: "Mon",
      hours: 2,
    },

    {
      day: "Tue",
      hours: 4,
    },

    {
      day: "Wed",
      hours: 3,
    },

    {
      day: "Thu",
      hours: 6,
    },

    {
      day: "Fri",
      hours: 5,
    },

    {
      day: "Sat",
      hours: 7,
    },

    {
      day: "Sun",
      hours: 4,
    },
  ];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="min-h-screen pb-10 text-white"
    >
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h1 className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-5xl font-black text-transparent">
            Analytics Dashboard
          </h1>

          <p className="mt-3 text-slate-400">
            Track productivity,
            performance & study
            progress 🚀
          </p>
        </div>

        {/* ACHIEVEMENT CARD */}
        <motion.div
          whileHover={{
            scale: 1.03,
          }}
          className="rounded-[30px] border border-violet-500/20 bg-gradient-to-br from-violet-500/20 to-cyan-500/10 p-6 backdrop-blur-2xl"
        >
          <div className="flex items-center gap-4">

            <div className="rounded-2xl bg-violet-500/20 p-4">
              <Trophy className="h-8 w-8 text-yellow-300" />
            </div>

            <div>
              <p className="text-sm text-slate-300">
                Completion Rate
              </p>

              <h2 className="mt-1 text-4xl font-black">
                {
                  stats.completionRate
                }
                %
              </h2>
            </div>
          </div>
        </motion.div>
      </div>

      {/* TOP STATS */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Tasks"
          value={stats.total}
          icon={Activity}
          color="from-violet-500 to-indigo-500"
        />

        <StatCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle2}
          color="from-green-500 to-emerald-500"
        />

        <StatCard
          title="Pending"
          value={stats.pending}
          icon={Clock3}
          color="from-orange-500 to-yellow-500"
        />

        <StatCard
          title="High Priority"
          value={stats.highPriority}
          icon={Flame}
          color="from-red-500 to-pink-500"
        />
      </div>

      {/* MAIN GRID */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* PRODUCTIVITY GRAPH */}
        <motion.div
          whileHover={{
            y: -5,
          }}
          className="xl:col-span-2 rounded-[32px] border border-white/10 bg-[#0b1120]/70 p-6 backdrop-blur-2xl"
        >
          <div className="mb-6 flex items-center justify-between">

            <div>
              <h2 className="text-2xl font-bold">
                Weekly Productivity
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Daily study hour
                tracking
              </p>
            </div>

            <div className="rounded-2xl bg-violet-500/10 p-3">
              <Target className="h-6 w-6 text-violet-400" />
            </div>
          </div>

          <div className="h-[320px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <AreaChart
                data={
                  productivityData
                }
              >
                <defs>
                  <linearGradient
                    id="colorHours"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#8b5cf6"
                      stopOpacity={
                        0.8
                      }
                    />

                    <stop
                      offset="95%"
                      stopColor="#8b5cf6"
                      stopOpacity={
                        0
                      }
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                />

                <XAxis
                  dataKey="day"
                  stroke="#94a3b8"
                />

                <YAxis
                  stroke="#94a3b8"
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="#8b5cf6"
                  fillOpacity={1}
                  fill="url(#colorHours)"
                  strokeWidth={4}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* PIE CHART */}
        <motion.div
          whileHover={{
            y: -5,
          }}
          className="rounded-[32px] border border-white/10 bg-[#0b1120]/70 p-6 backdrop-blur-2xl"
        >
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Task Status
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Completed vs Pending
            </p>
          </div>

          <div className="h-[300px]">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  outerRadius={110}
                  innerRadius={70}
                  paddingAngle={5}
                >
                  {pieData.map(
                    (
                      entry,
                      index
                    ) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.color
                        }
                      />
                    )
                  )}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* LEGEND */}
          <div className="mt-4 space-y-3">

            {pieData.map(
              (item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3"
                >
                  <div className="flex items-center gap-3">

                    <div
                      className="h-4 w-4 rounded-full"
                      style={{
                        background:
                          item.color,
                      }}
                    />

                    <span className="text-sm text-slate-300">
                      {item.name}
                    </span>
                  </div>

                  <span className="font-bold">
                    {item.value}
                  </span>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>

      {/* PRIORITY GRAPH */}
      <motion.div
        whileHover={{
          y: -5,
        }}
        className="mt-6 rounded-[32px] border border-white/10 bg-[#0b1120]/70 p-6 backdrop-blur-2xl"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            Priority Distribution
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Task priority analytics
          </p>
        </div>

        <div className="h-[320px]">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={priorityData}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.05)"
              />

              <XAxis
                dataKey="name"
                stroke="#94a3b8"
              />

              <YAxis
                stroke="#94a3b8"
              />

              <Tooltip />

              <Bar
                dataKey="tasks"
                radius={[
                  10,
                  10,
                  0,
                  0,
                ]}
                fill="#8b5cf6"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* QUOTE CARD */}
      <motion.div
        whileHover={{
          scale: 1.01,
        }}
        className="mt-6 overflow-hidden rounded-[32px] border border-violet-500/10 bg-gradient-to-r from-violet-500/10 via-cyan-500/5 to-transparent p-8 backdrop-blur-2xl"
      >
        <h2 className="text-2xl font-black leading-relaxed">
          “Small progress every day
          leads to massive success
          over time.”
        </h2>

        <p className="mt-3 text-slate-400">
          Stay consistent with your
          study sessions and keep
          improving 📈
        </p>
      </motion.div>
    </motion.div>
  );
}

// STAT CARD
function StatCard({
  title,
  value,
  icon: Icon,
  color,
}) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -5,
      }}
      className={`relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br ${color} p-[1px]`}
    >
      <div className="h-full rounded-[30px] bg-[#0b1120]/90 p-6 backdrop-blur-2xl">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-sm text-slate-400">
              {title}
            </p>

            <h2 className="mt-3 text-4xl font-black">
              {value}
            </h2>
          </div>

          <div className="rounded-2xl bg-white/10 p-4">
            <Icon className="h-7 w-7 text-white" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default AnalyticsPage;