import React from "react";
import EditableText from "./EditableText";
import { Trash2 } from "lucide-react";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";

const Column = ({
  column,
  onAddTask,
  onUpdateColumn,
  onUpdateTask,
  onDeleteColumn,
  onDeleteTask,
}) => {

  const { setNodeRef } = useDroppable({ id: column.id });

  return (
    <div
      ref={setNodeRef}
      className="w-[350px] min-w-[350px] bg-bg-secondary p-4 rounded-lg shadow relative"
    >
      <button
        onClick={() => onDeleteColumn(column.id)}
        className="absolute top-2 right-2 p-1 hover:bg-bg-hover rounded"
        title="Delete Column"
      >
        <Trash2 size={18} />
      </button>

      <h2 className="font-semibold text-lg mb-4">
        <EditableText
          value={column.title}
          onChange={(newTitle) => onUpdateColumn(column.id, newTitle)}
        />
      </h2>

      <SortableContext items={column.tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-3 min-h-[50px] mb-4">
          {column.tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              columnId={column.id}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      </SortableContext>

      <button
        onClick={() => onAddTask(column.id)}
        className="w-full py-2 px-3 rounded bg-accent-primary text-text-inverse hover:bg-accent-primary-hover transition"
      >
        + Add Task
      </button>
    </div>
  );
};

export default Column;
