export default function Header({ total }) {
  return (
    <header className="topbar">
      <div className="topbar__inner">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true">✈</span>
          <div className="brand__text">
            <span className="brand__name">Fare&amp;Stay</span>
            <span className="brand__tag">Hotel Boarding Desk</span>
          </div>
        </div>
        <div className="topbar__meta">
          <span className="meta__count">
            {total > 0 ? `${total} hotel${total === 1 ? "" : "s"} on the manifest` : "— hotels"}
          </span>
        </div>
      </div>
    </header>
  );
}
