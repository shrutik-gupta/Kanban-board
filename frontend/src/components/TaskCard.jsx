import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Trash2 } from "lucide-react";
import EditableText from "./EditableText";

const TaskCard = ({ task, columnId, onUpdateTask, onDeleteTask }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: task.id });

  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="relative p-4 rounded-lg bg-bg-card border border-border-default shadow-sm flex flex-col gap-2 cursor-grab"
    >
      <button
        onClick={() => onDeleteTask(columnId, task.id)}
        className="bg-bg-secondary absolute top-2 right-2 p-1 hover:bg-bg-hover rounded"
        title="Delete Task"
      >
        <Trash2 size={16} />
      </button>

      <EditableText
        value={task.title}
        onChange={(newTitle) => onUpdateTask(columnId, task.id, { title: newTitle })}
        className="font-semibold text-base"
      />

      <EditableText
        value={task.description || ""}
        onChange={(newDesc) => onUpdateTask(columnId, task.id, { description: newDesc })}
        placeholder="Add description..."
        multiline
        className="text-sm text-text-secondary leading-relaxed"
      />
    </div>
  );
};

export default TaskCard;
