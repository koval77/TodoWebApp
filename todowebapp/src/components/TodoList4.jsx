import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

/**
 * TodoList4
 *
 * A small, focused todo list component intended to integrate with the TodoWebApp.
 * - Controlled-ish: accepts `initialTodos` and exposes `onChange` when the list changes.
 * - Minimal styling so it can be themed by the app.
 */

const inputStyle = {
  padding: "8px",
  fontSize: "14px",
  width: "100%",
  boxSizing: "border-box",
  marginBottom: "8px",
};

const listStyle = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const itemStyle = {
  display: "flex",
  alignItems: "center",
  padding: "8px 0",
  borderBottom: "1px solid #eee",
};

const labelStyle = {
  flex: 1,
  marginLeft: "8px",
  wordBreak: "break-word",
};

const buttonStyle = {
  marginLeft: "8px",
  padding: "4px 8px",
  fontSize: "13px",
};

function createTodo(text) {
  return {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`,
    text: String(text),
    completed: false,
  };
}

export default function TodoList4({ initialTodos, onChange, placeholder }) {
  const [todos, setTodos] = useState(() =>
    Array.isArray(initialTodos) ? initialTodos.map((t) => ({ ...t })) : []
  );
  const [newText, setNewText] = useState("");

  useEffect(() => {
    // keep parent in sync when internal list changes
    if (typeof onChange === "function") {
      onChange(todos);
    }
  }, [todos, onChange]);

  useEffect(() => {
    // respond to changes in initialTodos prop by replacing internal list
    if (Array.isArray(initialTodos)) {
      setTodos(initialTodos.map((t) => ({ ...t })));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTodos.length]);

  function handleAdd(e) {
    e.preventDefault();
    const text = newText.trim();
    if (!text) return;
    const todo = createTodo(text);
    setTodos((s) => [todo, ...s]);
    setNewText("");
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div>
      <form onSubmit={handleAdd}>
        <input
          aria-label="Add todo"
          placeholder={placeholder}
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          style={inputStyle}
        />
      </form>

      <ul style={listStyle}>
        {todos.length === 0 && <li style={{ padding: "8px 0", color: "#666" }}>No todos</li>}
        {todos.map((todo) => (
          <li key={todo.id} style={itemStyle}>
            <input
              type="checkbox"
              checked={Boolean(todo.completed)}
              onChange={() => toggleTodo(todo.id)}
              aria-label={`Mark "${todo.text}" as ${todo.completed ? "incomplete" : "complete"}`}
            />
            <span
              style={{
                ...labelStyle,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#999" : "#111",
              }}
            >
              {todo.text}
            </span>
            <button
              type="button"
              onClick={() => removeTodo(todo.id)}
              style={buttonStyle}
              aria-label={`Delete "${todo.text}"`}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

TodoList4.propTypes = {
  initialTodos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      text: PropTypes.string.isRequired,
      completed: PropTypes.bool,
    })
  ),
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
};

TodoList4.defaultProps = {
  initialTodos: [],
  onChange: undefined,
  placeholder: "What needs to be done?",
};