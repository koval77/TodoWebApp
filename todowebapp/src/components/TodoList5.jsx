import React, { useEffect, useState } from "react";

const STORAGE_KEY = "todolist5:v1";

function useLocalTodos(key, initial = []) {
    const [todos, setTodos] = useState(() => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : initial;
        } catch {
            return initial;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(todos));
        } catch {
            // ignore storage errors
        }
    }, [key, todos]);

    return [todos, setTodos];
}

export default function TodoList5({ initialTodos = [] }) {
    const [todos, setTodos] = useLocalTodos(STORAGE_KEY, initialTodos);
    const [text, setText] = useState("");
    const [filter, setFilter] = useState("all"); // all | active | completed

    function addTodo(e) {
        e.preventDefault();
        const title = text.trim();
        if (!title) return;
        const newTodo = {
            id: Date.now(),
            title,
            completed: false
        };
        setTodos([newTodo, ...todos]);
        setText("");
    }

    function toggleTodo(id) {
        setTodos(todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
    }

    function deleteTodo(id) {
        setTodos(todos.filter(t => t.id !== id));
    }

    function clearCompleted() {
        setTodos(todos.filter(t => !t.completed));
    }

    const filtered = todos.filter(t => {
        if (filter === "active") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
    });

    const remaining = todos.filter(t => !t.completed).length;

    return (
        <section className="todo-list-5">
            <h2>Todo List 5</h2>

            <form onSubmit={addTodo} style={{ marginBottom: 12 }}>
                <input
                    aria-label="New todo"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="What needs to be done?"
                />
                <button type="submit">Add</button>
            </form>

            <div style={{ marginBottom: 8 }}>
                <button
                    onClick={() => setFilter("all")}
                    aria-pressed={filter === "all"}
                >
                    All
                </button>
                <button
                    onClick={() => setFilter("active")}
                    aria-pressed={filter === "active"}
                >
                    Active
                </button>
                <button
                    onClick={() => setFilter("completed")}
                    aria-pressed={filter === "completed"}
                >
                    Completed
                </button>
            </div>

            <ul>
                {filtered.length === 0 && <li className="empty">No todos</li>}
                {filtered.map(todo => (
                    <li key={todo.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                            aria-label={`Toggle ${todo.title}`}
                        />
                        <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
                            {todo.title}
                        </span>
                        <button onClick={() => deleteTodo(todo.id)} aria-label={`Delete ${todo.title}`}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            <footer style={{ marginTop: 12 }}>
                <span>{remaining} item{remaining !== 1 ? "s" : ""} left</span>
                <button onClick={clearCompleted} style={{ marginLeft: 8 }}>
                    Clear completed
                </button>
            </footer>
        </section>
    );
}