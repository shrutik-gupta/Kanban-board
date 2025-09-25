import React from "react";
import { Plus } from "lucide-react";

const AddTask = () => {
  return (
    <button className="w-full p-2 mt-2 text-sm text-text-secondary bg-bg-hover rounded-md flex items-center gap-2 hover:text-text-primary">
      <Plus size={16} /> Add Task
    </button>
  );
};

export default AddTask;
