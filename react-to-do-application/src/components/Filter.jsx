export default function FilterComponent({ filter, onFilterChange }) {
  return (
    <select
      className="filter"
      value={filter}
      onChange={(e) => onFilterChange(e.target.value)}
    >
      <option value="all">All</option>
      <option value="completed">Completed</option>
      <option value="pending">Pending</option>
    </select>
  );
}
