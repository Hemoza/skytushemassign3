import { useState } from "react";

function TodoItem({ todo, onUpdateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleEditSubmit = (event) => {
    event.preventDefault();

    const wasUpdated = onUpdateTodo(todo.id, editText);

    if (wasUpdated) {
      setIsEditing(false);
    }
  };

  const cancelEditing = () => {
    setEditText(todo.title);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      {isEditing ? (
        <form className="edit-form" onSubmit={handleEditSubmit}>
          <input
            type="text"
            value={editText}
            onChange={(event) => setEditText(event.target.value)}
            aria-label={`Edit ${todo.title}`}
            autoFocus
          />
          <div className="item-actions">
            <button type="submit" className="save-button">
              Save
            </button>
            <button type="button" onClick={cancelEditing}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <label className="task-check">
            <input
              type="checkbox"
              checked={todo.completed}
              readOnly
              data-action="toggle"
              data-id={todo.id}
            />
            <span>{todo.title}</span>
          </label>

          <div className="item-actions">
            <button
              type="button"
              data-action="edit"
              data-id={todo.id}
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>
            <button
              type="button"
              className="danger-button"
              data-action="delete"
              data-id={todo.id}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
