import { useState } from "react";

export default function InputComponent({ setSearchText, onAddTodo, onSearch }) {
  const [text, setText] = useState("");

  return (
    <nav>
      <input
        className="add-todo-input"
        placeholder="Add"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onAddTodo(text);
            setText("");
          }
        }}
      />
      <button
        onClick={() => {
          onAddTodo(text);
          setText("");
        }}
      >
        Add
      </button>

      <input placeholder="Search" onChange={(e) => onSearch(e.target.value)} />
    </nav>
  );
}
