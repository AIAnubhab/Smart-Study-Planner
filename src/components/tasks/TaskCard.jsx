// src/components/tasks/TaskCard.jsx
import React from "react";
import { CheckCircle2, Circle, Flag } from "lucide-react";

function TaskCard({ task, onToggleComplete }) {
  const priorityColor =
    task.priority === "high"
      ? "text-red-500"
      : task.priority === "low"
      ? "text-gray-400"
      : "text-amber-500";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white px-3 py-2 text-xs shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-dark-200 dark:bg-dark-100">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-gray-50">
            {task.title}
          </p>
          {task.subject && (
            <p className="mt-0.5 text-[11px] text-gray-500 dark:text-gray-400">
              {task.subject}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          className="mt-0.5 text-gray-400 hover:text-green-500"
        >
          {task.completed ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <Circle className="h-4 w-4" />
          )}
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
        <span className="inline-flex items-center gap-1">
          <Flag className={`h-3 w-3 ${priorityColor}`} />
          <span className={priorityColor}>{task.priority}</span>
        </span>
        {task.dueDate && (
          <span>{new Date(task.dueDate).toLocaleDateString()}</span>
        )}
      </div>
    </div>
  );
}

export default React.memo(TaskCard);