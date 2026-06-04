import TodoItem from "./TodoItem.jsx";

const emptyMessages = {
  all: "No tasks yet. Add your first task above.",
  completed: "No completed tasks yet.",
  pending: "No pending tasks. Nice work."
};

function TodoList({ todos, filter, onToggleTodo, onDeleteTodo, onUpdateTodo }) {
  const handleListClick = (event) => {
    const actionElement = event.target.closest("[data-action]");

    if (!actionElement) {
      return;
    }

    const { action, id } = actionElement.dataset;

    // One parent click handler manages list actions with event delegation.
    if (action === "toggle") {
      onToggleTodo(id);
    }

    if (action === "delete") {
      onDeleteTodo(id);
    }
  };

  if (todos.length === 0) {
    return <p className="empty-state">{emptyMessages[filter]}</p>;
  }

  return (
    <ul className="todo-list" onClick={handleListClick}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onUpdateTodo={onUpdateTodo} />
      ))}
    </ul>
  );
}

export default TodoList;
