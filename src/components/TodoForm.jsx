import { useState } from "react";

function TodoForm({ onAddTodo, error }) {
  const [taskText, setTaskText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const wasAdded = onAddTodo(taskText);

    if (wasAdded) {
      setTaskText("");
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="task-input">New task</label>
      <div className="form-row">
        <input
          id="task-input"
          type="text"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="Add a task, for example: Finish assignment"
        />
        <button type="submit">Add</button>
      </div>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default TodoForm;
