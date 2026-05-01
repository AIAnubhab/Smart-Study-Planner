# Smart Study Planner 🎓

Smart Study Planner is a modern productivity web app that helps students track their study goals, manage tasks, focus with Pomodoro sessions, and visualize their progress in a clean dashboard.

It combines a task manager, focus timer, streak tracker, and quick-learning tools into one place so you can study smarter, not harder.

---

## ✨ Features

- **Interactive Dashboard**
  - Daily greeting with current date and time
  - Productivity ring based on completed tasks
  - Quick overview cards: daily streak, focus minutes, Pomodoro sessions, completed tasks

- **Task Management**
  - Add, edit, and complete tasks
  - Mark one task as your **Priority Task** for the day
  - See completed vs pending tasks at a glance

- **Pomodoro Focus Timer**
  - 25‑minute focus sessions with a built‑in timer
  - Automatic session count (**Pomodoro Sessions Today**)
  - Start directly from the **Quick Actions** section

- **Focus Goals**
  - Set a daily focus time goal (in minutes)
  - Track today’s focus progress and completion percentage

- **Daily Streaks**
  - Maintain a streak by studying every day
  - Visual feedback to keep you motivated

- **Smart Wiki Assistant**
  - Search any topic using the Wikipedia API
  - See title, summary, thumbnail, and link to full article
  - Perfect for quick concept revision

- **Clean UI & Animations**
  - Built with **React**, **Tailwind CSS**, **Framer Motion**, and **lucide-react** icons for a modern, responsive interface

---

## 🛠 Tech Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** lucide-react
- **State Management:** React Context API
- **Date Handling:** dayjs
- **API:** Wikipedia REST API for Smart Wiki

---

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm (comes with Node) or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/AIAnubhab/Smart-Study-Planner.git

# 2. Go into the project folder
cd Smart-Study-Planner

# 3. Install dependencies
npm install
# or
yarn install
```

### Running the app in development

```bash
npm run dev
# or
yarn dev
```

Then open the URL shown in your terminal (usually `http://localhost:5173`) in your browser.

### Build for production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `dist` folder.[web:85][web:90]

---

## 📂 Project Structure

```txt
Smart-Study-Planner/
├── public/
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   └── PomodoroTimer.jsx
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   ├── TaskContext.jsx
│   │   ├── SubjectContext.jsx
│   │   ├── PomodoroContext.jsx
│   │   ├── FocusGoalContext.jsx
│   │   ├── ChatHistoryContext.jsx
│   │   ├── StreakContext.jsx
│   │   └── PriorityTaskContext.jsx
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── TasksPage.jsx
│   │   ├── CalendarPage.jsx
│   │   ├── AnalyticsPage.jsx
│   │   └── AssistantPage.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

*(You can adjust this tree if your structure is slightly different.)*

---

## 🧠 How It Works (High-Level)

- **App.jsx** wraps the app with all providers (theme, tasks, subjects, Pomodoro, focus goals, chat history, streaks, priority task) and React Router.
- **AppRoutes.jsx** defines routes for the landing page, dashboard, tasks, calendar, analytics, and assistant, all using `MainLayout`.
- **DashboardPage.jsx** shows:
  - Stats cards (streak, focus minutes, Pomodoro sessions, completed tasks)
  - Priority task for the day
  - Quick actions (start Pomodoro, open notes, calendar, analytics)
  - Smart Wiki search using `fetch` from the Wikipedia REST API.
- **PomodoroContext.jsx** + **PomodoroTimer.jsx** handle the focus timer and daily Pomodoro session count.

---

## 📈 Future Improvements (Ideas)

- User authentication and cloud sync
- Dark/light theme toggle from Settings
- More detailed analytics for focus time and task completion
- Mobile app version

---

## 🤝 Contributing

Pull requests and suggestions are welcome.

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

You can choose a license (for example MIT) and place it here, e.g.:

This project is licensed under the MIT License.

---

## 🙋‍♂️ Author

**Anubhab (AIAnubhab)**  
Feel free to reach out via GitHub issues for feedback or questions.
