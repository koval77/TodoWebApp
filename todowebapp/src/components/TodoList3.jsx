import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';

/**
 * Simple todo list component used in the app.
 *
 * - Supports adding, toggling complete, and removing todos.
 * - Supports simple filtering: all / active / completed.
 *
 * This file aims to be small and easy to integrate into the existing project.
 */
export default function TodoList3({ initialTodos }) {
  const [todos, setTodos] = useState(() => (initialTodos || []).map(normalizeTodo));
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');

  function normalizeTodo(t) {
    return {
      id: t.id ?? cryptoRandomId(),
      text: String(t.text ?? '').trim(),
      completed: Boolean(t.completed),
    };
  }

  function cryptoRandomId() {
    // Fallback simple id generator; not cryptographically required here.
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function addTodo(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTodo = {
      id: cryptoRandomId(),
      text: trimmed,
      completed: false,
    };
    setTodos((s) => [newTodo, ...s]);
    setText('');
  }

  function toggleTodo(id) {
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function removeTodo(id) {
    setTodos((s) => s.filter((t) => t.id !== id));
  }

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const counts = useMemo(() => {
    return {
      total: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    };
  }, [todos]);

  return (
    <section className="todo-list-3">
      <header>
        <h2>Todos</h2>
        <form onSubmit={addTodo} aria-label="Add todo form">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new todo..."
            aria-label="New todo"
            className="todo-input"
          />
          <button type="submit" className="btn-add" aria-label="Add todo">
            Add
          </button>
        </form>
        <div className="filters" role="tablist" aria-label="Filter todos">
          <button
            type="button"
            onClick={() => setFilter('all')}
            aria-pressed={filter === 'all'}
            className={filter === 'all' ? 'active' : ''}
          >
            All ({counts.total})
          </button>
          <button
            type="button"
            onClick={() => setFilter('active')}
            aria-pressed={filter === 'active'}
            className={filter === 'active' ? 'active' : ''}
          >
            Active ({counts.active})
          </button>
          <button
            type="button"
            onClick={() => setFilter('completed')}
            aria-pressed={filter === 'completed'}
            className={filter === 'completed' ? 'active' : ''}
          >
            Completed ({counts.completed})
          </button>
        </div>
      </header>

      <ul className="todo-items" aria-live="polite">
        {filtered.length === 0 ? (
          <li className="empty">No todos</li>
        ) : (
          filtered.map((t) => (
            <li key={t.id} className={`todo-item ${t.completed ? 'completed' : ''}`}>
              <label>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTodo(t.id)}
                  aria-label={`Mark ${t.text} ${t.completed ? 'incomplete' : 'complete'}`}
                />
                <span className="todo-text">{t.text}</span>
              </label>
              <button
                type="button"
                aria-label={`Remove ${t.text}`}
                className="btn-remove"
                onClick={() => removeTodo(t.id)}
              >
                Remove
              </button>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}

TodoList3.propTypes = {
  initialTodos: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      text: PropTypes.string,
      completed: PropTypes.bool,
    })
  ),
};

TodoList3.defaultProps = {
  initialTodos: [],
};