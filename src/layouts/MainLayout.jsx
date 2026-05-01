// src/layouts/MainLayout.jsx

import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  BarChart3,
  MessageCircle,
  Settings,
  Sun,
  Moon,
  Menu,
  X,
  Sparkles,
  Bell,
  Search,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext.jsx";

const navItems = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/tasks",
    label: "Tasks",
    icon: CheckSquare,
  },
  {
    to: "/calendar",
    label: "Calendar",
    icon: Calendar,
  },
  {
    to: "/analytics",
    label: "Analytics",
    icon: BarChart3,
  },
  {
    to: "/assistant",
    label: "Assistant",
    icon: MessageCircle,
  },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings,
  },
];

function MainLayout({ children }) {
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentPage =
    navItems.find((item) =>
      location.pathname === "/"
        ? item.to === "/dashboard"
        : location.pathname.startsWith(item.to)
    )?.label || "Dashboard";

  return (
    <div className="flex h-screen overflow-hidden bg-[#030712] text-white">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-cyan-500/20 blur-[140px]" />
      </div>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            />

            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3 }}
              className="fixed left-0 top-0 z-50 flex h-full w-[280px] flex-col border-r border-white/10 bg-[#0b1120]/95 p-5 backdrop-blur-2xl md:hidden"
            >
              <SidebarContent
                darkMode={darkMode}
                toggleTheme={toggleTheme}
                location={location}
                setMobileOpen={setMobileOpen}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden w-[290px] flex-col border-r border-white/10 bg-white/5 backdrop-blur-2xl md:flex">
        <div className="flex h-full flex-col p-5">
          {/* Logo */}
          <div className="mb-10 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-cyan-500 shadow-[0_0_35px_rgba(139,92,246,0.6)]">
              <Sparkles className="h-6 w-6 text-white" />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-wide">
                Study Planner
              </h1>
              <p className="text-sm text-slate-400">
                Smart Productivity Hub
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col gap-3">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const active = location.pathname.startsWith(item.to);

              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <NavLink
                    to={item.to}
                    className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl px-4 py-4 transition-all duration-300 ${
                      active
                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_0_25px_rgba(139,92,246,0.5)]"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium tracking-wide">
                      {item.label}
                    </span>

                    {active && (
                      <motion.div
                        layoutId="active-pill"
                        className="absolute right-4 h-2 w-2 rounded-full bg-white"
                      />
                    )}
                  </NavLink>
                </motion.div>
              );
            })}
          </nav>

          {/* Bottom Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="mt-6 overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-600/20 to-cyan-500/10 p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">Focus Mode</h3>
                <p className="mt-1 text-sm text-slate-300">
                  Stay distraction free
                </p>
              </div>
              <div className="h-3 w-3 animate-pulse rounded-full bg-green-400" />
            </div>

            <button
              onClick={toggleTheme}
              className="mt-5 flex w-full items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm transition hover:bg-white/20"
            >
              <span>{darkMode ? "Dark Theme" : "Light Theme"}</span>
              {darkMode ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>
          </motion.div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1120]/70 backdrop-blur-2xl">
          <div className="flex items-center justify-between px-5 py-4 lg:px-8">
            {/* Left */}
            <div className="flex items-center gap-4">
              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen(true)}
                className="rounded-xl bg-white/5 p-2 hover:bg-white/10 md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div>
                <p className="text-sm text-slate-400">
                  Welcome Back 👋
                </p>
                <h2 className="text-2xl font-bold">
                  {currentPage}
                </h2>
              </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="hidden items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 lg:flex">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-sm outline-none placeholder:text-slate-500"
                />
              </div>

              {/* Notifications */}
              <button className="relative rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10">
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>

              {/* Theme */}
              <button
                onClick={toggleTheme}
                className="rounded-2xl border border-white/10 bg-white/5 p-3 hover:bg-white/10"
              >
                {darkMode ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </button>

              {/* Profile */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-sm font-bold shadow-[0_0_25px_rgba(139,92,246,0.5)]"
              >
                AB
              </motion.div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto px-4 py-5 lg:px-8 lg:py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-[1700px]"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ darkMode, toggleTheme, location, setMobileOpen }) {
  return (
    <>
      {/* Top */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500">
            <Sparkles className="h-5 w-5 text-white" />
          </div>

          <div>
            <h2 className="font-bold">Study Planner</h2>
            <p className="text-xs text-slate-400">Productivity Hub</p>
          </div>
        </div>

        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-xl bg-white/5 p-2"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname.startsWith(item.to);

          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-4 rounded-2xl px-4 py-4 transition-all ${
                active
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Theme */}
      <button
        onClick={toggleTheme}
        className="mt-5 flex items-center justify-between rounded-2xl bg-white/10 px-4 py-4"
      >
        <span>{darkMode ? "Dark Theme" : "Light Theme"}</span>
        {darkMode ? (
          <Moon className="h-4 w-4" />
        ) : (
          <Sun className="h-4 w-4" />
        )}
      </button>
    </>
  );
}

export default MainLayout;