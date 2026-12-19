export const PRIORITIES = ["high", "medium", "low"];
export const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };
export const DEFAULT_CATEGORIES = ["General", "College", "Personal", "Work"];

// Today's date as YYYY-MM-DD in the user's local time zone.
export function todayString() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function isOverdue(todo) {
  return Boolean(todo.due) && !todo.done && todo.due < todayString();
}

export function formatDate(str) {
  if (!str) return "";
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// Checks imported JSON and keeps only valid tasks.
export function cleanImported(data) {
  if (!Array.isArray(data)) return null;
  return data
    .filter((t) => t && typeof t.text === "string" && t.text.trim())
    .map((t) => ({
      id: typeof t.id === "string" ? t.id : makeId(),
      text: t.text.trim(),
      done: Boolean(t.done),
      priority: PRIORITIES.includes(t.priority) ? t.priority : "medium",
      category: typeof t.category === "string" && t.category ? t.category : "General",
      due: typeof t.due === "string" ? t.due : "",
      createdAt: typeof t.createdAt === "number" ? t.createdAt : Date.now(),
    }));
}
