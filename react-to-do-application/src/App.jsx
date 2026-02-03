import { useEffect, useState } from "react";
import InputComponent from "./components/Input";
import FilterComponent from "./components/Filter";
import ListComponent from "./components/List";
import EditComponent from "./components/EditTodo";
import "./App.css";

export default function App() {
  const [pendingTodos, setPendingTodos] = useState(
    () => JSON.parse(localStorage.getItem("pendingList")) || [],
  );
  const [completedTodos, setCompletedTodos] = useState(
    () => JSON.parse(localStorage.getItem("completedList")) || [],
  );
  const [filter, setFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [editingTodo, setEditingTodo] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  
  useEffect(() => {
    localStorage.setItem("pendingList", JSON.stringify(pendingTodos));
  }, [pendingTodos]);

  useEffect(() => {
    localStorage.setItem("completedList", JSON.stringify(completedTodos));
  }, [completedTodos]);

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);

    return () => clearTimeout(id);
  }, [searchText]);

  function addTodo(title) {
    if (!title.trim()) {
      window.alert("Invalid input. Field must not be empty");
      return;
    }
    setPendingTodos((prev) => [
      { id: crypto.randomUUID(), title, completed: false },
      ...prev,
    ]);
  }

  function deleteTodo(id) {
    setPendingTodos((prev) => prev.filter((t) => t.id !== id));
    setCompletedTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function toggleTodo(todo) {
    if (todo.completed) {
      setCompletedTodos((prev) => prev.filter((t) => t.id !== todo.id));
      setPendingTodos((prev) => [{ ...todo, completed: false }, ...prev]);
    } else {
      setPendingTodos((prev) => prev.filter((t) => t.id !== todo.id));
      setCompletedTodos((prev) => [{ ...todo, completed: true }, ...prev]);
    }
  }

  function saveEdit(id, newTitle) {
    setPendingTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t)),
    );
    setCompletedTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t)),
    );
    setEditingTodo(null);
  }

  const allTodos = [...pendingTodos, ...completedTodos];

  const visibleTodos = allTodos
    .filter((todo) => {
      if (filter === "completed") return todo.completed;
      if (filter === "pending") return !todo.completed;
      return true;
    })
    .filter((todo) =>
      todo.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  return (
    <>
      <h1>To-Do List</h1>

      <InputComponent onAddTodo={addTodo} onSearch={setSearchText} />

      <FilterComponent filter={filter} onFilterChange={setFilter} />

      <ListComponent
        todos={visibleTodos}
        onDelete={deleteTodo}
        onToggle={toggleTodo}
        onEdit={setEditingTodo}
      />

      <EditComponent
        todo={editingTodo}
        onSave={saveEdit}
        onCancel={() => setEditingTodo(null)}
      />
    </>
  );
}
