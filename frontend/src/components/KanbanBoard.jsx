import React, { useState } from "react";
import Column from "./Column";
import AddColumn from "./AddColumn";
import TaskCard from "./TaskCard";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  horizontalListSortingStrategy,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

const KanbanBoard = () => {
  const [columns, setColumns] = useState([
    { id: "todo", title: "To Do", tasks: [] },
    { id: "inprogress", title: "In Progress", tasks: [] },
    { id: "done", title: "Done", tasks: [] },
  ]);

  const [activeId, setActiveId] = useState(null);
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragStart = (event) => {
    const { active } = event;
    setActiveId(active.id);

    columns.forEach((col) => {
      const task = col.tasks.find((t) => t.id === active.id);
      if (task) setActiveTask({ ...task, columnId: col.id });
    });
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    setActiveTask(null);

    if (!over) return;

    if (columns.find((col) => col.id === active.id)) {
      const oldIndex = columns.findIndex((col) => col.id === active.id);
      const newIndex = columns.findIndex((col) => col.id === over.id);
      setColumns(arrayMove(columns, oldIndex, newIndex));
      return;
    }

    let sourceColumn = null;
    let task = null;
    columns.forEach((col) => {
      const found = col.tasks.find((t) => t.id === active.id);
      if (found) {
        sourceColumn = col;
        task = found;
      }
    });
    if (!sourceColumn || !task) return;

    let newColumns = columns.map((col) =>
      col.id === sourceColumn.id
        ? { ...col, tasks: col.tasks.filter((t) => t.id !== task.id) }
        : col
    );

    let destColumn = newColumns.find((col) => col.id === over.id);
    if (!destColumn) destColumn = newColumns.find((col) => col.tasks.some((t) => t.id === over.id));
    if (!destColumn) return;

    const overTaskIndex = destColumn.tasks.findIndex((t) => t.id === over.id);
    const tasksCopy = [...destColumn.tasks];
    if (overTaskIndex === -1) tasksCopy.push(task);
    else tasksCopy.splice(overTaskIndex, 0, task);

    newColumns = newColumns.map((col) =>
      col.id === destColumn.id ? { ...col, tasks: tasksCopy } : col
    );

    setColumns(newColumns);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={columns.map((col) => col.id)} strategy={horizontalListSortingStrategy}>
        <div className="flex flex-wrap gap-4 p-4">
          {columns.map((col) => (
            <Column
              key={col.id}
              column={col}
              onAddTask={(colId) => {
                const newTask = { id: `task-${Date.now()}`, title: "New Task", description: "" };
                setColumns((prev) =>
                  prev.map((c) =>
                    c.id === colId ? { ...c, tasks: [...c.tasks, newTask] } : c
                  )
                );
              }}
              onUpdateColumn={(colId, title) =>
                setColumns((prev) => prev.map((c) => (c.id === colId ? { ...c, title } : c)))
              }
              onUpdateTask={(colId, taskId, updates) =>
                setColumns((prev) =>
                  prev.map((c) =>
                    c.id === colId
                      ? {
                          ...c,
                          tasks: c.tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)),
                        }
                      : c
                  )
                )
              }
              onDeleteColumn={(colId) =>
                setColumns((prev) => prev.filter((c) => c.id !== colId))
              }
              onDeleteTask={(colId, taskId) =>
                setColumns((prev) =>
                  prev.map((c) =>
                    c.id === colId
                      ? { ...c, tasks: c.tasks.filter((t) => t.id !== taskId) }
                      : c
                  )
                )
              }
            />
          ))}
          <AddColumn onAddColumn={() => setColumns([...columns, { id: `col-${Date.now()}`, title: "New Column", tasks: [] }])} />
        </div>
      </SortableContext>

      <DragOverlay>
        {activeTask ? (
          <div className="p-4 rounded-lg bg-bg-card border border-border-default shadow-lg">
            {activeTask.title}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default KanbanBoard;
