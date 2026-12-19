export default function Toolbar({
  filter, setFilter,
  search, setSearch,
  categoryFilter, setCategoryFilter,
  sortBy, setSortBy,
  categories,
}) {
  return (
    <div className="toolbar">
      <input
        type="search"
        className="text-input"
        placeholder="Search tasks"
        aria-label="Search tasks"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="toolbar-row">
        <div className="filters" role="group" aria-label="Filter by status">
          {["all", "active", "completed", "overdue"].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <label>
          Category
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="newest">Newest first</option>`n            <option value="oldest">Oldest first</option>
            <option value="due">Due date</option>
            <option value="priority">Priority</option>
            <option value="alpha">A to Z</option>
          </select>
        </label>
      </div>
    </div>
  );
}
