export default function ItemComponent({ todo, onDelete, onToggle, onEdit }) {
  return (
    <li className={todo.completed ? "completed" : "pending"}>
      <input
        id={todo.id}
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo)}
      />
      <label htmlFor={todo.id}>{todo.title}</label>
      <button className="edit" onClick={() => onEdit(todo)}>
        Edit
      </button>
      <button className="delete" onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </li>
  );
}
