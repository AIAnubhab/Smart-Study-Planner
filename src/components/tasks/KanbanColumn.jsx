// src/components/tasks/KanbanColumn.jsx
import React from "react";
import { useDroppable } from "@dnd-kit/core";

function KanbanColumn({ id, title, tasks, renderTask }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div className="flex flex-1 flex-col rounded-2xl bg-gray-50 p-3 text-xs shadow-inner dark:bg-dark-100">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold text-gray-700 dark:text-gray-200">
          {title}
        </p>
        <span className="rounded-full bg-gray-200 px-2 py-0.5 text-[10px] text-gray-700 dark:bg-dark-200 dark:text-gray-200">
          {tasks.length}
        </span>
      </div>
      <div
        ref={setNodeRef}
        className={`flex-1 space-y-2 rounded-xl border border-dashed border-gray-200 p-2 dark:border-dark-200 ${
          isOver ? "bg-gray-100/80 dark:bg-dark-200/60" : ""
        }`}
      >
        {tasks.map((t) => renderTask(t))}
      </div>
    </div>
  );
}

export default React.memo(KanbanColumn);