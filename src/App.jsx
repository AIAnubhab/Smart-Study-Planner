// src/App.jsx

import React from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { TaskProvider } from "./context/TaskContext.jsx";
import { SubjectProvider } from "./context/SubjectContext.jsx";
import { PomodoroProvider } from "./context/PomodoroContext.jsx";
import { FocusGoalProvider } from "./context/FocusGoalContext.jsx";
import { ChatHistoryProvider } from "./context/ChatHistoryContext.jsx";
import { StreakProvider } from "./context/StreakContext.jsx";
import { PriorityTaskProvider } from "./context/PriorityTaskContext.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <TaskProvider>
          <SubjectProvider>
            <PomodoroProvider>
              <FocusGoalProvider>
                <ChatHistoryProvider>
                  <StreakProvider>
                    <PriorityTaskProvider>
                      {/* remove fixed h-screen so routes can control layout */}
                      <AppRoutes />
                    </PriorityTaskProvider>
                  </StreakProvider>
                </ChatHistoryProvider>
              </FocusGoalProvider>
            </PomodoroProvider>
          </SubjectProvider>
        </TaskProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;