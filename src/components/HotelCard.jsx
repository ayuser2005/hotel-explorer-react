function formatPrice(price) {
  return Number(price).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

export default function HotelCard({ hotel, onOpen }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(hotel);
    }
  };

  return (
    <article
      className="card"
      tabIndex={0}
      onClick={() => onOpen(hotel)}
      onKeyDown={handleKeyDown}
    >
      <div className="card__photo">
        <img loading="lazy" src={hotel.thumbnail || hotel.photos?.[0] || ""} alt={hotel.name} />
        <span className="card__rating">★ {Number(hotel.rating).toFixed(1)}</span>
      </div>
      <div className="card__perf" aria-hidden="true" />
      <div className="card__body">
        <div className="card__row">
          <h2 className="card__name">{hotel.name}</h2>
          <span className="card__price">{formatPrice(hotel.price)}</span>
        </div>
        <p className="card__location">{hotel.location}</p>
        <p className="card__desc">{hotel.description}</p>
        <div className="card__foot">
          <span className="card__id">TAG #{String(hotel.id).padStart(4, "0")}</span>
          <span className="card__cta">View pass →</span>
        </div>
      </div>
    </article>
  );
}
