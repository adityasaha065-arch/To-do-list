import { useEffect, useMemo, useRef, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage.js";
import TodoForm from "./components/TodoForm.jsx";
import TodoItem from "./components/TodoItem.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Stats from "./components/Stats.jsx";
import { DEFAULT_CATEGORIES, PRIORITY_RANK, cleanImported, isOverdue, makeId } from "./utils.js";

export default function App() {
  const [todos, setTodos] = useLocalStorage("react-to-do-list:tasks", []);
  const [customCategories, setCustomCategories] = useLocalStorage("react-to-do-list:categories", []);
  const [theme, setTheme] = useLocalStorage("react-to-do-list:theme", "light");

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [newCategory, setNewCategory] = useState("");
  const [toast, setToast] = useState(null); // { message, undo? }
  const toastTimer = useRef(null);
  const fileInput = useRef(null);

  const categories = useMemo(
    () => [...DEFAULT_CATEGORIES, ...customCategories],
    [customCategories]
  );

  // Apply the theme to the whole page.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function showToast(message, undo) {
    clearTimeout(toastTimer.current);
    setToast({ message, undo });
    toastTimer.current = setTimeout(() => setToast(null), 6000);
  }

  function addTodo({ text, priority, category, due }) {
    const todo = { id: makeId(), text, done: false, priority, category, due, createdAt: Date.now() };
    setTodos((prev) => [todo, ...prev]);
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function updateTodo(id, changes) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  }

  function deleteTodo(id) {
    const removed = todos.find((t) => t.id === id);
    const index = todos.findIndex((t) => t.id === id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
    showToast("Task deleted.", () =>
      setTodos((prev) => {
        const copy = [...prev];
        copy.splice(Math.min(index, copy.length), 0, removed);
        return copy;
      })
    );
  }

  function clearCompleted() {
    const removed = todos.filter((t) => t.done);
    if (removed.length === 0) return;
    setTodos((prev) => prev.filter((t) => !t.done));
    showToast(`${removed.length} completed ${removed.length === 1 ? "task" : "tasks"} cleared.`, () =>
      setTodos((prev) => [...prev, ...removed])
    );
  }

  function addCategory(e) {
    e.preventDefault();
    const name = newCategory.trim();
    if (!name) return;
    if (categories.some((c) => c.toLowerCase() === name.toLowerCase())) {
      showToast(`The category "${name}" already exists.`);
      return;
    }
    setCustomCategories((prev) => [...prev, name]);
    setNewCategory("");
  }

  function exportTasks() {
    const blob = new Blob([JSON.stringify(todos, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "react-to-do-list-tasks.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function importTasks(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const cleaned = cleanImported(JSON.parse(reader.result));
        if (!cleaned) throw new Error("Not a task list");
        // Add any categories from the file that we don't have yet.
        const known = new Set(categories.map((c) => c.toLowerCase()));
        const extra = [...new Set(cleaned.map((t) => t.category))].filter(
          (c) => !known.has(c.toLowerCase())
        );
        if (extra.length) setCustomCategories((prev) => [...prev, ...extra]);
        setTodos(cleaned);
        showToast(`Imported ${cleaned.length} tasks.`);
      } catch {
        showToast("That file isn't a valid task list (.json exported from this app).");
      }
    };
    reader.readAsText(file);
  }

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = todos.filter((t) => {
      if (filter === "active" && t.done) return false;
      if (filter === "completed" && !t.done) return false;
      if (filter === "overdue" && !isOverdue(t)) return false;
      if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
      if (q && !t.text.toLowerCase().includes(q)) return false;
      return true;
    });
    const sorted = [...list];
    if (sortBy === "newest") sorted.sort((a, b) => b.createdAt - a.createdAt);
    if (sortBy === "oldest") sorted.sort((a, b) => a.createdAt - b.createdAt);
    if (sortBy === "alpha") sorted.sort((a, b) => a.text.localeCompare(b.text));
    if (sortBy === "priority") sorted.sort((a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]);
    if (sortBy === "due")
      sorted.sort((a, b) => {
        if (!a.due && !b.due) return 0;
        if (!a.due) return 1; // tasks without a due date go last
        if (!b.due) return -1;
        return a.due.localeCompare(b.due);
      });
    return sorted;
  }, [todos, filter, categoryFilter, search, sortBy]);

  const hasCompleted = todos.some((t) => t.done);

  let emptyMessage = "No tasks yet. Add your first one above.";
  if (todos.length > 0) emptyMessage = "No tasks match your filters.";

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1>React To Do List</h1>
          <p className="sub">Plan your tasks, set priorities and due dates, and track your progress.</p>
        </div>
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </header>

      <Stats todos={todos} />
      <TodoForm categories={categories} onAdd={addTodo} />

      <section className="card list-card">
        <Toolbar
          filter={filter} setFilter={setFilter}
          search={search} setSearch={setSearch}
          categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter}
          sortBy={sortBy} setSortBy={setSortBy}
          categories={categories}
        />
        {visible.length === 0 ? (
          <p className="empty">{emptyMessage}</p>
        ) : (
          <ul className="list">
            {visible.map((t) => (
              <TodoItem
                key={t.id}
                todo={t}
                categories={categories}
                onToggle={toggleTodo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        )}
        <div className="list-footer">
          <span>Showing {visible.length} of {todos.length}</span>
          <button className="link" onClick={clearCompleted} disabled={!hasCompleted}>
            Clear completed
          </button>
        </div>
      </section>

      <section className="card tools">
        <form className="inline-form" onSubmit={addCategory}>
          <input
            type="text"
            className="text-input"
            placeholder="New category name"
            aria-label="New category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button type="submit">Add category</button>
        </form>
        <div className="inline-form">
          <button onClick={exportTasks} disabled={todos.length === 0}>Export tasks (JSON)</button>
          <button onClick={() => fileInput.current.click()}>Import tasks</button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            onChange={importTasks}
            hidden
          />
        </div>
      </section>

      {toast && (
        <div className="toast" role="status">
          <span>{toast.message}</span>
          {toast.undo && (
            <button
              onClick={() => {
                toast.undo();
                setToast(null);
              }}
            >
              Undo
            </button>
          )}
        </div>
      )}
    </main>
  );
}
