export default function EmptyState({ onReset }) {
  return (
    <div className="empty">
      <span className="empty__glyph">◌</span>
      <h3>No hotels match this route</h3>
      <p>Try widening the price band, lowering the minimum rating, or clearing the city filter.</p>
      <button type="button" className="btn btn--ghost" onClick={onReset}>
        Clear filters
      </button>
    </div>
  );
}
