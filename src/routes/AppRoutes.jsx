// src/routes/AppRoutes.jsx

import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import LandingPage from "../pages/LandingPage.jsx";

// Lazy-loaded pages
const DashboardPage = React.lazy(() => import("../pages/DashboardPage.jsx"));
const TasksPage = React.lazy(() => import("../pages/TasksPage.jsx"));
const CalendarPage = React.lazy(() => import("../pages/CalendarPage.jsx"));
const AnalyticsPage = React.lazy(() => import("../pages/AnalyticsPage.jsx"));
const AssistantPage = React.lazy(() => import("../pages/AssistantPage.jsx"));
const SettingsPage = React.lazy(() => import("../pages/SettingsPage.jsx")); // <— ADD THIS

const fallback = <div className="p-4 text-slate-50">Loading...</div>;

function AppRoutes() {
  return (
    <Routes>
      {/* Landing page = root "/" */}
      <Route path="/" element={<LandingPage />} />

      {/* Dashboard + other app pages use MainLayout */}
      <Route
        path="/dashboard"
        element={
          <MainLayout>
            <Suspense fallback={fallback}>
              <DashboardPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/tasks"
        element={
          <MainLayout>
            <Suspense fallback={fallback}>
              <TasksPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/calendar"
        element={
          <MainLayout>
            <Suspense fallback={fallback}>
              <CalendarPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/analytics"
        element={
          <MainLayout>
            <Suspense fallback={fallback}>
              <AnalyticsPage />
            </Suspense>
          </MainLayout>
        }
      />

      <Route
        path="/assistant"
        element={
          <MainLayout>
            <Suspense fallback={fallback}>
              <AssistantPage />
            </Suspense>
          </MainLayout>
        }
      />

      {/* SETTINGS ROUTE – this is what you were missing */}
      <Route
        path="/settings"
        element={
          <MainLayout>
            <Suspense fallback={fallback}>
              <SettingsPage />
            </Suspense>
          </MainLayout>
        }
      />

      {/* 404 fallback */}
      <Route
        path="*"
        element={
          <MainLayout>
            <div className="p-4 text-slate-50">Page not found</div>
          </MainLayout>
        }
      />
    </Routes>
  );
}

export default AppRoutes;