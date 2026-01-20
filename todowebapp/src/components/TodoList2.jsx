import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

/*
  TodoList2 - a small, self-contained todo list component meant to integrate
  into the existing TodoWebApp. It manages a local list of todos but exposes
  optional callbacks so parent components can stay in sync.
*/

export default function TodoList2({ todos: initialTodos, onAdd, onToggle, onDelete }) {
  const [todos, setTodos] = useState(initialTodos || []);
  const [text, setText] = useState('');

  // Keep local state in sync when parent provides new todos array
  useEffect(() => {
    setTodos(initialTodos || []);
  }, [initialTodos]);

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTodo = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      text: trimmed,
      completed: false
    };

    const next = [...todos, newTodo];
    setTodos(next);
    setText('');

    if (typeof onAdd === 'function') {
      onAdd(newTodo, next);
    }
  }

  function handleToggle(id) {
    const next = todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
    setTodos(next);

    const changed = next.find(t => t.id === id);
    if (typeof onToggle === 'function') {
      onToggle(changed, next);
    }
  }

  function handleDelete(id) {
    const next = todos.filter(t => t.id !== id);
    setTodos(next);

    if (typeof onDelete === 'function') {
      onDelete(id, next);
    }
  }

  return (
    <section aria-label="TodoList2">
      <form onSubmit={handleAdd} style={{ marginBottom: 12 }}>
        <input
          type="text"
          placeholder="Add todo..."
          value={text}
          onChange={e => setText(e.target.value)}
          aria-label="New todo"
        />
        <button type="submit">Add</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.length === 0 && <li style={{ color: '#666' }}>No todos yet.</li>}
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 0',
              borderBottom: '1px solid rgba(0,0,0,0.04)'
            }}
          >
            <input
              type="checkbox"
              checked={!!todo.completed}
              onChange={() => handleToggle(todo.id)}
              aria-label={`Toggle ${todo.text}`}
            />
            <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => handleDelete(todo.id)} aria-label={`Delete ${todo.text}`}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

TodoList2.propTypes = {
  todos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      text: PropTypes.string.isRequired,
      completed: PropTypes.bool
    })
  ),
  onAdd: PropTypes.func,
  onToggle: PropTypes.func,
  onDelete: PropTypes.func
};

TodoList2.defaultProps = {
  todos: [],
  onAdd: undefined,
  onToggle: undefined,
  onDelete: undefined
};