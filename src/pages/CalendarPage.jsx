// src/pages/CalendarPage.jsx

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";

import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Trophy,
  Target,
} from "lucide-react";
import { useTasks } from "../context/TaskContext.jsx";

function CalendarPage() {
  const { tasks, addTask } = useTasks();

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formPriority, setFormPriority] = useState("Medium");
  const [formCompleted, setFormCompleted] = useState(false);

  // Stats
  const totalEvents = tasks.length;
  const pendingEvents = tasks.filter((t) => !t.completed).length;
  const completedEvents = tasks.filter((t) => t.completed).length;

  // Map tasks → FullCalendar events
  const events = useMemo(
  () =>
    tasks
      .filter((task) => task.dueDate && !task.completed) // only pending tasks with dates
      .map((task) => ({
        id: task.id,
        title: task.title || "Untitled task",
        start: task.dueDate,
        end: task.dueDate,
        backgroundColor: "#8b5cf6", // all pending, so use pending color
        borderColor: "transparent",
        textColor: "#ffffff",
        extendedProps: {
          completed: false,
          priority: task.priority || "Medium",
          description: task.description || "No description",
        },
      })),
  [tasks]
);

  const handleEventClick = (clickInfo) => {
    const event = clickInfo.event;
    setSelectedEvent({
      id: event.id,
      title: event.title,
      date: event.start,
      completed: event.extendedProps.completed,
      priority: event.extendedProps.priority,
      description: event.extendedProps.description,
    });
    setSelectedDate(null);
  };

  const handleDateClick = (arg) => {
    setSelectedDate(arg.dateStr);
    setFormTitle("");
    setFormDescription("");
    setFormPriority("Medium");
    setFormCompleted(false);
    setSelectedEvent(null);
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!selectedDate || !formTitle.trim()) return;

    addTask({
      title: formTitle.trim(),
      description: formDescription.trim(),
      dueDate: selectedDate,
      completed: formCompleted,
      priority: formPriority,
    });

    setFormTitle("");
    setFormDescription("");
    setFormPriority("Medium");
    setFormCompleted(false);
    setSelectedDate(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pb-10 text-slate-50"
    >
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-3xl bg-violet-500/20 p-4 shadow-lg shadow-violet-500/20">
            <CalendarDays className="h-7 w-7 text-violet-400" />
          </div>
          <div>
            <h1 className="text-4xl font-black">Study Calendar</h1>
            <p className="mt-2 text-sm text-slate-400">
              Plan your study sessions, exams, and project deadlines.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <StatCard icon={BookOpen} title="Total tasks" value={totalEvents} />
          <StatCard icon={Target} title="Pending" value={pendingEvents} />
          <StatCard icon={Trophy} title="Completed" value={completedEvents} />
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-4">
        {/* CALENDAR */}
        <div className="xl:col-span-3 overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/80 p-5 backdrop-blur-2xl">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
            initialView="dayGridMonth"
            events={events}
            selectable={true}
            editable={false}
            eventClick={handleEventClick}
            dateClick={handleDateClick}
            height="auto"
            dayMaxEvents={3}
            weekends={true}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
            }}
            buttonText={{
              today: "Today",
              month: "Month",
              week: "Week",
              day: "Day",
              list: "Agenda",
            }}
          />
        </div>

        {/* SIDEBAR */}
        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
            <h2 className="mb-5 text-2xl font-bold">
              {selectedDate ? "Add task on this date" : selectedEvent ? "Task details" : "Task details"}
            </h2>

            {selectedDate ? (
              // Add task form
              <form className="space-y-4" onSubmit={handleAddEvent}>
                <div>
                  <p className="text-xs text-slate-400">Selected date</p>
                  <p className="text-sm font-medium">
                    {new Date(selectedDate).toLocaleDateString()}
                  </p>
                </div>

                <div>
                  <label className="text-sm text-slate-400">Title</label>
                  <input
                    type="text"
                    className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2 text-sm outline-none focus:border-violet-400"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Chemistry chapter 3"
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-400">Description</label>
                  <textarea
                    className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2 text-sm outline-none focus:border-violet-400"
                    rows={3}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="What will you study?"
                  />
                </div>

                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-sm text-slate-400">Priority</label>
                    <select
                      className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2 text-sm outline-none focus:border-violet-400"
                      value={formPriority}
                      onChange={(e) => setFormPriority(e.target.value)}
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 pt-6">
                    <input
                      id="completed"
                      type="checkbox"
                      className="h-4 w-4 rounded border-white/20 bg-slate-950/60"
                      checked={formCompleted}
                      onChange={(e) => setFormCompleted(e.target.checked)}
                    />
                    <label htmlFor="completed" className="text-sm text-slate-300">
                      Mark as completed
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-2xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-600"
                  >
                    Add task
                  </button>
                  <button
                    type="button"
                    className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/10"
                    onClick={() => setSelectedDate(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : selectedEvent ? (
              // Event details
              <div className="space-y-5">
                <div>
                  <p className="text-sm text-slate-400">Task</p>
                  <h3 className="mt-2 text-xl font-bold">{selectedEvent.title}</h3>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                  <Clock3 className="h-5 w-5 text-cyan-400" />
                  <div>
                    <p className="text-xs text-slate-400">Due date</p>
                    <p className="text-sm font-medium">
                      {selectedEvent.date
                        ? new Date(selectedEvent.date).toLocaleDateString()
                        : "No date"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                  {selectedEvent.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-400" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-orange-400" />
                  )}
                  <div>
                    <p className="text-xs text-slate-400">Status</p>
                    <p className="text-sm font-medium">
                      {selectedEvent.completed ? "Completed" : "Pending"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm text-slate-400">Priority</p>
                  <div
                    className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${
                      selectedEvent.priority === "High"
                        ? "bg-red-500/20 text-red-300"
                        : selectedEvent.priority === "Medium"
                        ? "bg-yellow-500/20 text-yellow-300"
                        : "bg-violet-500/20 text-violet-300"
                    }`}
                  >
                    {selectedEvent.priority}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm text-slate-400">Description</p>
                  <div className="rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-slate-300">
                    {selectedEvent.description}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-white/[0.02] text-center">
                <CalendarDays className="mb-4 h-12 w-12 text-slate-500" />
                <p className="text-lg font-semibold text-slate-300">
                  No task selected
                </p>
                <p className="mt-2 max-w-[260px] text-sm text-slate-500">
                  Click a date to create a task or click an existing task to view details.
                </p>
              </div>
            )}
          </div>

          {/* LEGEND */}
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
            <h2 className="mb-5 text-2xl font-bold">Legend</h2>
            <div className="space-y-4 text-sm">
              <LegendItem color="bg-violet-500" label="Pending tasks" />
              <LegendItem color="bg-green-500" label="Completed tasks" />
            </div>
          </div>
        </div>
      </div>

      {/* FullCalendar styles */}
      <style>
        {`
          .fc {
            color: white;
            font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          }
          .fc-toolbar-title {
            font-size: 1.2rem !important;
            font-weight: 800 !important;
          }
          .fc-button {
            background: rgba(255,255,255,0.06) !important;
            border: 1px solid rgba(255,255,255,0.08) !important;
            color: white !important;
            border-radius: 14px !important;
            padding: 6px 12px !important;
            transition: 0.3s ease;
            box-shadow: none !important;
          }
          .fc-button:hover {
            background: rgba(139,92,246,0.25) !important;
          }
          .fc-button-active {
            background: linear-gradient(to right, #7c3aed, #4f46e5) !important;
          }
          .fc-theme-standard td,
          .fc-theme-standard th,
          .fc-theme-standard .fc-scrollgrid {
            border-color: rgba(255,255,255,0.08) !important;
          }
          .fc-col-header-cell {
            background: rgba(255,255,255,0.03);
            padding: 12px 0;
          }
          .fc-daygrid-day:hover {
            background: rgba(255,255,255,0.03);
            transition: 0.2s ease;
          }
          .fc-day-today {
            background: rgba(139,92,246,0.12) !important;
          }
          .fc-event {
            border: none !important;
            border-radius: 10px !important;
            padding: 4px 8px !important;
            font-size: 12px !important;
            font-weight: 600 !important;
          }
          .fc-scrollgrid {
            border-radius: 22px;
            overflow: hidden;
          }
        `}
      </style>
    </motion.div>
  );
}

function StatCard({ icon: Icon, title, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-violet-500/20 p-3">
          <Icon className="h-5 w-5 text-violet-400" />
        </div>
        <div>
          <p className="text-xs text-slate-400">{title}</p>
          <h2 className="mt-1 text-2xl font-bold">{value}</h2>
        </div>
      </div>
    </div>
  );
}

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`h-4 w-4 rounded-full ${color}`} />
      <span className="text-sm text-slate-300">{label}</span>
    </div>
  );
}

export default CalendarPage;