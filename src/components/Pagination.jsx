export default function Pagination({ skip, limit, total, onPrev, onNext }) {
  if (total <= limit) return null;

  const from = total === 0 ? 0 : skip + 1;
  const to = Math.min(skip + limit, total);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" className="btn btn--ghost" onClick={onPrev} disabled={skip === 0}>
        ← Previous
      </button>
      <span className="pagination__info">{from}–{to} of {total}</span>
      <button type="button" className="btn btn--ghost" onClick={onNext} disabled={skip + limit >= total}>
        Next →
      </button>
    </nav>
  );
}
