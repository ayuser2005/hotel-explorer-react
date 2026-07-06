import { useEffect, useState } from "react";

const CITIES = [
  "Ahmedabad", "Bengaluru", "Chennai", "Delhi", "Goa", "Gurgaon",
  "Hyderabad", "Jaipur", "Kolkata", "Mumbai", "Noida", "Pune",
];


export default function FilterSidebar({ filters, onApply, onReset }) {
  const [draft, setDraft] = useState(filters);

  
  useEffect(() => setDraft(filters), [filters]);

  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));

  const apply = () => onApply(draft);

  const handleReset = () => {
    setDraft({
      search: "", location: "", minPrice: "", maxPrice: "",
      minRating: 0, orderBy: "", limit: 12,
    });
    onReset();
  };

  return (
    <aside className="stub" aria-label="Search and filters">
      <div className="stub__card">
        <div className="stub__row stub__row--title">
          <h1 className="stub__title">Find your stay</h1>
          <p className="stub__sub">Filter the manifest, pick a gate.</p>
        </div>

        <div className="field">
          <label htmlFor="searchInput">Destination or hotel name</label>
          <input
            type="text"
            id="searchInput"
            placeholder='e.g. Goa, or "Regal Crescent"'
            autoComplete="off"
            value={draft.search}
            onChange={(e) => set({ search: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && apply()}
          />
        </div>

        <div className="field">
          <label htmlFor="locationSelect">City</label>
          <select
            id="locationSelect"
            value={draft.location}
            onChange={(e) => {
              const location = e.target.value;
              set({ location });
              onApply({ ...draft, location });
            }}
          >
            <option value="">All cities</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="field field--split">
          <div>
            <label htmlFor="minPrice">Min price ₹</label>
            <input
              type="number" id="minPrice" min="0" placeholder="1000" inputMode="numeric"
              value={draft.minPrice}
              onChange={(e) => set({ minPrice: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="maxPrice">Max price ₹</label>
            <input
              type="number" id="maxPrice" min="0" placeholder="10000" inputMode="numeric"
              value={draft.maxPrice}
              onChange={(e) => set({ maxPrice: e.target.value })}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="ratingRange">
            Minimum rating <span className="field__value">{Number(draft.minRating).toFixed(1)}★</span>
          </label>
          <input
            type="range" id="ratingRange" min="0" max="5" step="0.5"
            value={draft.minRating}
            onChange={(e) => set({ minRating: Number(e.target.value) })}
            onMouseUp={apply}
            onTouchEnd={apply}
          />
        </div>

        <div className="field">
          <label htmlFor="sortSelect">Sort by</label>
          <select
            id="sortSelect"
            value={draft.orderBy}
            onChange={(e) => {
              const orderBy = e.target.value;
              set({ orderBy });
              onApply({ ...draft, orderBy });
            }}
          >
            <option value="">Relevance (default)</option>
            <option value="price">Price — low to high</option>
            <option value="-price">Price — high to low</option>
            <option value="-rating">Rating — high to low</option>
            <option value="rating">Rating — low to high</option>
            <option value="name">Name — A to Z</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="limitSelect">Results per page</label>
          <select
            id="limitSelect"
            value={draft.limit}
            onChange={(e) => {
              const limit = Number(e.target.value);
              set({ limit });
              onApply({ ...draft, limit });
            }}
          >
            <option value={9}>9</option>
            <option value={12}>12</option>
            <option value={24}>24</option>
            <option value={48}>48</option>
          </select>
        </div>

        <div className="stub__actions">
          <button type="button" className="btn btn--ghost" onClick={handleReset}>
            Clear filters
          </button>
          <button type="button" className="btn btn--primary" onClick={apply}>
            Search
          </button>
        </div>
      </div>

      <p className="stub__footnote">
        Live data from the Hotel Search API — 500 mock listings across 12 Indian cities.
      </p>
    </aside>
  );
}
