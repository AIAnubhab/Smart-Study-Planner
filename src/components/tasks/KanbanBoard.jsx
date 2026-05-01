// src/components/tasks/KanbanBoard.jsx
import React from "react";
import {
  DndContext,
  useDraggable,
  DragOverlay,
  closestCorners,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import KanbanColumn from "./KanbanColumn.jsx";
import TaskCard from "./TaskCard.jsx";

function DraggableTask({ task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
      data: { task },
    });

  const style = {
    transform: transform ? CSS.Translate.toString(transform) : undefined,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <TaskCard task={task} onToggleComplete={() => {}} />
    </div>
  );
}

function KanbanBoard({ tasks, onStatusChange, onToggleComplete }) {
  const [activeTask, setActiveTask] = React.useState(null);

  const columns = {
    pending: tasks.filter((t) => t.status === "pending"),
    progress: tasks.filter((t) => t.status === "progress"),
    done: tasks.filter((t) => t.status === "done"),
  };

  function handleDragStart(event) {
    const task = event.active.data.current?.task;
    setActiveTask(task || null);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;
    const task = active.data.current?.task;
    if (!task) return;

    const statusMap = {
      pending: "pending",
      progress: "progress",
      done: "done",
    };

    const newStatus = statusMap[over.id];
    if (newStatus && newStatus !== task.status) {
      onStatusChange(task.id, newStatus);
    }
  }

  return (
    <DndContext
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid gap-3 md:grid-cols-3">
        <KanbanColumn
          id="pending"
          title="Pending"
          tasks={columns.pending}
          renderTask={(t) => (
            <DraggableTask key={t.id} task={t} onToggleComplete={onToggleComplete} />
          )}
        />
        <KanbanColumn
          id="progress"
          title="In progress"
          tasks={columns.progress}
          renderTask={(t) => (
            <DraggableTask key={t.id} task={t} onToggleComplete={onToggleComplete} />
          )}
        />
        <KanbanColumn
          id="done"
          title="Completed"
          tasks={columns.done}
          renderTask={(t) => (
            <DraggableTask key={t.id} task={t} onToggleComplete={onToggleComplete} />
          )}
        />
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="w-64">
            <TaskCard task={activeTask} onToggleComplete={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default KanbanBoard;