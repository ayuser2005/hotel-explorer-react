import { useState } from "react";
import Header from "./components/Header";
import FilterSidebar from "./components/FilterSidebar";
import HotelGrid from "./components/HotelGrid";
import Pagination from "./components/Pagination";
import BoardingPassModal from "./components/BoardingPassModal";
import StatusBanner from "./components/StatusBanner";
import { useHotels } from "./hooks/useHotels";

export default function App() {
  const {
    filters, updateFilters, resetFilters,
    skip, nextPage, prevPage,
    hotels, total, loading, error,
  } = useHotels();

  const [selectedHotel, setSelectedHotel] = useState(null);

  return (
    <>
      <Header total={total} />

      <main className="layout">
        <FilterSidebar filters={filters} onApply={updateFilters} onReset={resetFilters} />

        <section className="results" aria-label="Hotel results">
          <StatusBanner message={error} />

          <HotelGrid
            hotels={hotels}
            loading={loading}
            limit={filters.limit}
            onOpen={setSelectedHotel}
            onReset={resetFilters}
          />

          <Pagination
            skip={skip}
            limit={filters.limit}
            total={total}
            onPrev={prevPage}
            onNext={nextPage}
          />
        </section>
      </main>

      <footer className="sitefooter">
        <p>
          Built on the{" "}
          <a href="https://demohotelsapi.pythonanywhere.com/" target="_blank" rel="noopener noreferrer">
            Hotel Search API
          </a>{" "}
          ·  Project, prices are illustrative.
        </p>
      </footer>

      {selectedHotel && (
        <BoardingPassModal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} />
      )}
    </>
  );
}
