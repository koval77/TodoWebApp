import React, { memo } from 'react';
import PropTypes from 'prop-types';

/**
 * TodoList6
 *
 * A presentational list component for todo items.
 * - Expects `items` array of { id, text, completed }.
 * - Calls `onToggle(id)` when a checkbox is toggled.
 * - Calls `onDelete(id)` when the delete button is pressed.
 *
 * Keep this component purely presentational so logic can live in a parent container.
 */
function TodoList6({ items, onToggle, onDelete, className }) {
  if (!items || items.length === 0) {
    return <div className={className}>No todos found.</div>;
  }

  return (
    <ul className={className} aria-label="Todo list">
      {items.map((item) => (
        <li
          key={item.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.25rem 0',
          }}
        >
          <input
            type="checkbox"
            id={`todo-${item.id}`}
            checked={Boolean(item.completed)}
            onChange={() => onToggle?.(item.id)}
            aria-checked={Boolean(item.completed)}
          />
          <label
            htmlFor={`todo-${item.id}`}
            style={{
              textDecoration: item.completed ? 'line-through' : 'none',
              flex: 1,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            {item.text}
          </label>
          <button
            type="button"
            onClick={() => onDelete?.(item.id)}
            aria-label={`Delete todo ${item.text}`}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#c00',
              cursor: 'pointer',
              padding: '0.25rem',
            }}
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}

TodoList6.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
      text: PropTypes.string.isRequired,
      completed: PropTypes.bool,
    })
  ),
  onToggle: PropTypes.func,
  onDelete: PropTypes.func,
  className: PropTypes.string,
};

TodoList6.defaultProps = {
  items: [],
  onToggle: undefined,
  onDelete: undefined,
  className: '',
};

export default memo(TodoList6);