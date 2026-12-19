import { useState } from "react";
import { PRIORITIES, formatDate, isOverdue } from "../utils.js";

export default function TodoItem({ todo, categories, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo);

  function startEdit() {
    setDraft(todo);
    setEditing(true);
  }

  function save(e) {
    e.preventDefault();
    if (!draft.text.trim()) return;
    onUpdate(todo.id, { ...draft, text: draft.text.trim() });
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="item editing">
        <form className="edit-form" onSubmit={save}>
          <input
            type="text"
            className="text-input"
            autoFocus
            aria-label="Edit task text"
            value={draft.text}
            onChange={(e) => setDraft({ ...draft, text: e.target.value })}
            onKeyDown={(e) => e.key === "Escape" && setEditing(false)}
          />
          <div className="form-row">
            <select
              aria-label="Priority"
              value={draft.priority}
              onChange={(e) => setDraft({ ...draft, priority: e.target.value })}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p[0].toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>
            <select
              aria-label="Category"
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value })}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              type="date"
              aria-label="Due date"
              value={draft.due}
              onChange={(e) => setDraft({ ...draft, due: e.target.value })}
            />
            <button type="submit" className="primary">Save</button>
            <button type="button" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      </li>
    );
  }

  const overdue = isOverdue(todo);

  return (
    <li className={`item ${todo.done ? "done" : ""} ${overdue ? "overdue" : ""}`}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark done: ${todo.text}`}
      />
      <div className="item-main" onDoubleClick={startEdit}>
        <span className="item-text">{todo.text}</span>
        <div className="meta">
          <span className={`badge p-${todo.priority}`}>{todo.priority}</span>
          <span className="badge cat">{todo.category}</span>
          {todo.due && (
            <span className={`due ${overdue ? "late" : ""}`}>
              {overdue ? "Overdue: " : "Due "}
              {formatDate(todo.due)}
            </span>
          )}
        </div>
      </div>
      <div className="actions">
        <button className="link" onClick={startEdit} aria-label="Edit task">Edit</button>
        <button className="link danger" onClick={() => onDelete(todo.id)} aria-label="Delete task">
          Delete
        </button>
      </div>
    </li>
  );
}
