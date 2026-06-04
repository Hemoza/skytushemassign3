const filters = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "completed", label: "Completed" }
];

function TodoFilters({ activeFilter, onFilterChange, counts }) {
  return (
    <div className="filter-bar" aria-label="Filter tasks">
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={activeFilter === filter.id ? "active" : ""}
          onClick={() => onFilterChange(filter.id)}
        >
          {filter.label}
          <span>{counts[filter.id]}</span>
        </button>
      ))}
    </div>
  );
}

export default TodoFilters;
