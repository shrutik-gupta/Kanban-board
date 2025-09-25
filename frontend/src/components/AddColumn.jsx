import React from "react";
import { BadgePlus } from "lucide-react";

const AddColumn = ({ onAddColumn }) => {
  return (
    <button
      onClick={onAddColumn}
      className="h-[60px] w-[350px] min-w-[350px] rounded-lg bg-bg-primary border border-border-default p-4 text-start flex gap-2 items-center hover:bg-bg-secondary"
    >
      <BadgePlus size={18} /> Add Column
    </button>
  );
};

export default AddColumn;
