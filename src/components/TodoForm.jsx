import { useState } from "react";
import { PRIORITIES } from "../utils.js";

export default function TodoForm({ categories, onAdd }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState(categories[0] || "General");
  const [due, setDue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd({ text: text.trim(), priority, category, due });
    setText("");
    setDue("");
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="text-input"
        placeholder="What needs doing?"
        aria-label="New task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="form-row">
        <label>
          Priority
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p[0].toUpperCase() + p.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label>
          Due date
          <input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
        </label>
        <button type="submit" className="primary">
          Add task
        </button>
      </div>
    </form>
  );
}
