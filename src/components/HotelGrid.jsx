import HotelCard from "./HotelCard";
import Skeleton from "./Skeleton";
import EmptyState from "./EmptyState";

export default function HotelGrid({ hotels, loading, limit, onOpen, onReset }) {
  if (loading) {
    return (
      <div className="grid">
        {Array.from({ length: Math.min(limit, 12) }).map((_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    );
  }

  if (!hotels.length) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <div className="grid" aria-live="polite">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} onOpen={onOpen} />
      ))}
    </div>
  );
}
