import React, { useState } from "react";

const EditableText = ({
  value,
  onChange,
  placeholder = "Click to edit",
  multiline = false,
  className = "",
}) => {
  const [editing, setEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  const handleSave = () => {
    setEditing(false);
    if (tempValue.trim() !== value) {
      onChange(tempValue.trim());
    }
  };

  if (editing) {
    return multiline ? (
      <textarea
        value={tempValue}
        onChange={(e) => setTempValue(e.target.value)}
        onBlur={handleSave}
        autoFocus
        className={`w-full p-2 border rounded bg-bg-card text-text-primary ${className}`}
      />
    ) : (
      <input
        value={tempValue}
        onChange={(e) => setTempValue(e.target.value)}
        onBlur={handleSave}
        autoFocus
        className={`w-full p-2 border rounded bg-bg-card text-text-primary ${className}`}
      />
    );
  }

  return (
    <span
      onClick={() => setEditing(true)}
      className={`cursor-text ${value ? "" : "text-text-muted"} ${className}`}
    >
      {value || placeholder}
    </span>
  );
};

export default EditableText;
