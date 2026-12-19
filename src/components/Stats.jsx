export default function Stats({ todos }) {
  const total = todos.length;
  const done = todos.filter((t) => t.done).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <section className="card stats" aria-label="Progress">
      <div className="stats-numbers">
        <span><strong>{total}</strong> total</span>
        <span><strong>{total - done}</strong> active</span>
        <span><strong>{done}</strong> completed</span>
      </div>
      <div
        className="progress"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Completion"
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="progress-label">{percent}% complete</p>
    </section>
  );
}
