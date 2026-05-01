// src/pages/TasksPage.jsx

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ListTodo,
  Plus,
  Star,
  CheckCircle2,
  Circle,
  CalendarDays,
  Trash2,
  Pencil,
  Search,
  Sparkles,
  Target,
  Clock3,
  Flame,
} from "lucide-react";
import { useTasks } from "../context/TaskContext.jsx";

function TasksPage() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingTaskId, setEditingTaskId] = useState(null);

  // ADD OR UPDATE TASK
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
    };

    if (editingTaskId) {
      // UPDATE
      updateTask(editingTaskId, taskData);
      setEditingTaskId(null);
    } else {
      // ADD
      addTask({
        ...taskData,
        completed: false,
      });
    }

    // RESET
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
  };

  // TOGGLE COMPLETE
  const toggleCompleted = (task) => {
    updateTask(task.id, { completed: !task.completed });
  };

  // DELETE TASK
  const handleDelete = (id) => {
    deleteTask(id);
  };

  // EDIT TASK
  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setTitle(task.title || "");
    setDescription(task.description || "");
    setPriority(task.priority || "Medium");
    setDueDate(task.dueDate || "");
  };

  // FILTER TASKS
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All"
          ? true
          : filter === "Completed"
          ? task.completed
          : !task.completed;

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pb-10 text-white"
    >
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-[28px] bg-emerald-500/20 p-4 shadow-lg shadow-emerald-500/20">
            <ListTodo className="h-8 w-8 text-emerald-400" />
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-5xl font-black text-transparent">
              Smart Tasks
            </h1>
            <p className="mt-2 text-slate-400">
              Organize your study workflow smarter 🚀
            </p>
          </div>
        </div>

        {/* STATS */}
        <div className="flex flex-wrap gap-4">
          <StatCard
            title="Total"
            value={tasks.length}
            icon={Target}
            color="from-violet-500 to-indigo-500"
          />
          <StatCard
            title="Completed"
            value={completedCount}
            icon={CheckCircle2}
            color="from-green-500 to-emerald-500"
          />
          <StatCard
            title="Pending"
            value={pendingCount}
            icon={Clock3}
            color="from-orange-500 to-yellow-500"
          />
        </div>
      </div>

      {/* FORM */}
      <motion.div
        whileHover={{ y: -4 }}
        className="mb-8 rounded-[32px] border border-white/10 bg-[#0b1120]/80 p-6 backdrop-blur-2xl"
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-emerald-500/10 p-3">
            <Sparkles className="h-6 w-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">
              {editingTaskId ? "Edit Task" : "Add New Task"}
            </h2>
            <p className="text-sm text-slate-400">
              Manage your study tasks efficiently
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          {/* TITLE */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-slate-400">
              Task Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title..."
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm outline-none transition focus:border-emerald-400 focus:bg-white/10"
            />
          </div>

          {/* DESCRIPTION */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-slate-400">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write details..."
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm outline-none transition focus:border-emerald-400 focus:bg-white/10"
            />
          </div>

          {/* PRIORITY */}
          <div>
            <label className="mb-2 block text-sm text-slate-400">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm outline-none transition focus:border-emerald-400"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          {/* DATE */}
          <div>
            <label className="mb-2 block text-sm text-slate-400">
              Due Date
            </label>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <CalendarDays className="h-5 w-5 text-slate-500" />
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-transparent outline-none"
              />
            </div>
          </div>

          {/* BUTTON */}
          <div className="md:col-span-2 flex justify-end">
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold shadow-lg shadow-emerald-500/30"
            >
              {editingTaskId ? (
                <>
                  <Pencil className="h-5 w-5" />
                  Update Task
                </>
              ) : (
                <>
                  <Plus className="h-5 w-5" />
                  Add Task
                </>
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* SEARCH + FILTER */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl lg:w-[350px]">
          <Search className="h-5 w-5 text-slate-500" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {/* FILTER */}
        <div className="flex gap-3">
          {["All", "Pending", "Completed"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-2xl px-5 py-3 text-sm font-medium transition ${
                filter === item
                  ? "bg-emerald-500 text-white"
                  : "border border-white/10 bg-white/5 text-slate-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* TASKS */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredTasks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-[30px] border border-dashed border-white/10 bg-white/5 p-10 text-center"
            >
              <Flame className="mx-auto mb-4 h-12 w-12 text-slate-500" />
              <h2 className="text-2xl font-bold">No Tasks Found</h2>
              <p className="mt-2 text-sm text-slate-400">
                Add tasks to boost productivity ✨
              </p>
            </motion.div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={() => toggleCompleted(task)}
                onDelete={() => handleDelete(task.id)}
                onEdit={() => handleEdit(task)}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* TASK CARD */
function TaskCard({ task, onToggle, onDelete, onEdit }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 100 }}
      whileHover={{ y: -4 }}
      className="rounded-[30px] border border-white/10 bg-[#0b1120]/80 p-5 backdrop-blur-2xl"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
        {/* LEFT */}
        <div className="flex flex-1 items-start gap-4">
          <button onClick={onToggle} className="mt-1">
            {task.completed ? (
              <CheckCircle2 className="h-7 w-7 text-emerald-400" />
            ) : (
              <Circle className="h-7 w-7 text-slate-500" />
            )}
          </button>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                className={`text-xl font-bold ${
                  task.completed ? "line-through text-slate-500" : ""
                }`}
              >
                {task.title}
              </h2>
              <PriorityBadge priority={task.priority} />
            </div>

            {task.description && (
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {task.description}
              </p>
            )}

            {task.dueDate && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-xs text-slate-300">
                <CalendarDays className="h-4 w-4" />
                {new Date(task.dueDate).toLocaleDateString()}
              </div>
            )}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          <button
            onClick={onEdit}
            className="rounded-2xl bg-violet-500/10 p-3 text-violet-300 transition hover:bg-violet-500/20"
          >
            <Pencil className="h-5 w-5" />
          </button>
          <button
            onClick={onDelete}
            className="rounded-2xl bg-red-500/10 p-3 text-red-300 transition hover:bg-red-500/20"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* PRIORITY BADGE */
function PriorityBadge({ priority }) {
  const styles = {
    High: "bg-red-500/20 text-red-300",
    Medium: "bg-yellow-500/20 text-yellow-300",
    Low: "bg-emerald-500/20 text-emerald-300",
  };

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${styles[priority]}`}
    >
      <Star className="h-3 w-3" />
      {priority}
    </div>
  );
}

/* STAT CARD */
function StatCard({ title, value, icon: Icon, color }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`rounded-[28px] bg-gradient-to-r ${color} p-[1px]`}
    >
      <div className="rounded-[28px] bg-[#0b1120]/90 p-5 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">{title}</p>
            <h2 className="mt-2 text-3xl font-black">{value}</h2>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default TasksPage;