import React, { useMemo, useState } from "react";
import PropTypes from "prop-types";

/*
  TodoList component

  Props:
    - todos: Array<{ id: string|number, text: string, completed: boolean }>
    - onAdd: function(text) -> void
    - onToggle: function(id) -> void
    - onDelete: function(id) -> void

  This component is intentionally small and framework-agnostic:
  - Keeps local UI state for the "new todo" input and filtering.
  - Delegates persistence/actions to parent via callbacks.
*/

export default function TodoList({ todos, onAdd, onToggle, onDelete }) {
    const [newText, setNewText] = useState("");
    const [filter, setFilter] = useState("all"); // all | active | completed

    const filtered = useMemo(() => {
        switch (filter) {
            case "active":
                return todos.filter((t) => !t.completed);
            case "completed":
                return todos.filter((t) => t.completed);
            case "all":
            default:
                return todos;
        }
    }, [todos, filter]);

    const remainingCount = todos.filter((t) => !t.completed).length;

    function handleAdd(e) {
        e.preventDefault();
        const text = newText.trim();
        if (!text) {
            return;
        }
        if (typeof onAdd === "function") {
            onAdd(text);
        }
        setNewText("");
    }

    function handleKeyDown(e) {
        if (e.key === "Enter") {
            handleAdd(e);
        }
    }

    return (
        <section className="todo-list-component">
            <header>
                <h2>Todos</h2>
                <form onSubmit={handleAdd} aria-label="Add todo">
                    <input
                        type="text"
                        placeholder="What needs to be done?"
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        aria-label="New todo"
                    />
                    <button type="submit" aria-label="Add todo button">Add</button>
                </form>
            </header>

            <div className="filters" role="toolbar" aria-label="Filter todos">
                <button
                    type="button"
                    onClick={() => setFilter("all")}
                    aria-pressed={filter === "all"}
                >
                    All
                </button>
                <button
                    type="button"
                    onClick={() => setFilter("active")}
                    aria-pressed={filter === "active"}
                >
                    Active
                </button>
                <button
                    type="button"
                    onClick={() => setFilter("completed")}
                    aria-pressed={filter === "completed"}
                >
                    Completed
                </button>
            </div>

            <ul className="todo-list" aria-live="polite">
                {filtered.length === 0 ? (
                    <li className="empty">No todos</li>
                ) : (
                    filtered.map((todo) => (
                        <li key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={!!todo.completed}
                                    onChange={() => typeof onToggle === "function" && onToggle(todo.id)}
                                    aria-label={`Mark ${todo.text} as ${todo.completed ? "incomplete" : "completed"}`}
                                />
                                <span className="todo-text">{todo.text}</span>
                            </label>
                            <button
                                type="button"
                                className="delete"
                                onClick={() => typeof onDelete === "function" && onDelete(todo.id)}
                                aria-label={`Delete ${todo.text}`}
                            >
                                Delete
                            </button>
                        </li>
                    ))
                )}
            </ul>

            <footer className="summary">
                <span>{remainingCount} {remainingCount === 1 ? "item" : "items"} left</span>
            </footer>
        </section>
    );
}

TodoList.propTypes = {
    todos: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            text: PropTypes.string.isRequired,
            completed: PropTypes.bool,
        })
    ).isRequired,
    onAdd: PropTypes.func,
    onToggle: PropTypes.func,
    onDelete: PropTypes.func,
};