import { useState } from "react";

export default function EditComponent
({ todo, onSave, onCancel }) {
  const [text, setText] = useState(todo?.title || "");

  if (!todo) return null;

  return (
    <div className="overlay">
      <div className="edit-box">
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button onClick={() => onSave(todo.id, text)}>Save</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
