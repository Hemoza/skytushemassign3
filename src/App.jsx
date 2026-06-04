import { useEffect, useMemo, useState } from "react";
import TodoFilters from "./components/TodoFilters.jsx";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";

const STORAGE_KEY = "react-todo-app-items";

const createTodoId = () => {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `todo-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
};

const normalizeTodos = (savedTodos) => {
  if (!Array.isArray(savedTodos)) {
    return [];
  }

  return savedTodos
    .filter((todo) => todo && typeof todo.title === "string")
    .map((todo) => ({
      id: todo.id || createTodoId(),
      title: todo.title,
      completed: Boolean(todo.completed),
      createdAt: todo.createdAt || Date.now()
    }));
};

const getSavedTodos = () => {
  try {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    return savedTodos ? normalizeTodos(JSON.parse(savedTodos)) : [];
  } catch (error) {
    console.warn("Could not read todos from localStorage.", error);
    return [];
  }
};

function App() {
  const [todos, setTodos] = useState(getSavedTodos);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  // Keep localStorage in sync whenever the todo list changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.warn("Could not save todos to localStorage.", error);
    }
  }, [todos]);

  const filteredTodos = useMemo(() => {
    if (filter === "completed") {
      return todos.filter((todo) => todo.completed);
    }

    if (filter === "pending") {
      return todos.filter((todo) => !todo.completed);
    }

    return todos;
  }, [filter, todos]);

  const completedCount = todos.filter((todo) => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  const addTodo = (title) => {
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setError("Please enter a task before adding it.");
      return false;
    }

    setTodos((currentTodos) => [
      {
        id: createTodoId(),
        title: cleanTitle,
        completed: false,
        createdAt: Date.now()
      },
      ...currentTodos
    ]);
    setError("");
    return true;
  };

  const updateTodo = (id, nextTitle) => {
    const cleanTitle = nextTitle.trim();

    if (!cleanTitle) {
      setError("Task names cannot be empty.");
      return false;
    }

    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, title: cleanTitle } : todo
      )
    );
    setError("");
    return true;
  };

  const toggleTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
    setError("");
  };

  const deleteTodo = (id) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
    setError("");
  };

  return (
    <main className="app-shell">
      <section className="todo-panel" aria-labelledby="todo-heading">
        <header className="app-header">
          <div>
            <p className="eyebrow">Daily planner</p>
            <h1 id="todo-heading">Todo App</h1>
          </div>
          <div className="task-count" aria-label={`${pendingCount} pending tasks`}>
            <strong>{pendingCount}</strong>
            <span>pending</span>
          </div>
        </header>

        <TodoForm onAddTodo={addTodo} error={error} />

        <TodoFilters
          activeFilter={filter}
          onFilterChange={setFilter}
          counts={{
            all: todos.length,
            completed: completedCount,
            pending: pendingCount
          }}
        />

        <TodoList
          todos={filteredTodos}
          filter={filter}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onUpdateTodo={updateTodo}
        />
      </section>
    </main>
  );
}

export default App;
