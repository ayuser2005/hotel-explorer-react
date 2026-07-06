import { useEffect, useRef, useState } from "react";
import { fetchHotelById } from "../api/hotelApi";

function formatPrice(price) {
  return Number(price).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

export default function BoardingPassModal({ hotel, onClose }) {
  const [detail, setDetail] = useState(hotel);
  const overlayRef = useRef(null);

  
  useEffect(() => {
    setDetail(hotel);
    const controller = new AbortController();
    (async () => {
      try {
        const json = await fetchHotelById(hotel.id, { signal: controller.signal });
        if (json?.data) setDetail(json.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.warn("Falling back to cached hotel data:", err);
        }
      }
    })();
    return () => controller.abort();
  }, [hotel]);

  
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const photos = (detail.photos?.length ? detail.photos : [detail.thumbnail]).slice(0, 8);

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div className="pass" role="dialog" aria-modal="true" aria-labelledby="passHotelName">
        <button type="button" className="pass__close" aria-label="Close details" onClick={onClose}>
          ✕
        </button>

        <div className="pass__inner">
          <div className="pass__hero">
            <img src={detail.thumbnail} alt={detail.name} />
            <div className="pass__hero-overlay">
              <h2 id="passHotelName">{detail.name}</h2>
              <p>BOARDING PASS · TAG #{String(detail.id).padStart(4, "0")}</p>
            </div>
          </div>

          <div className="pass__stats">
            <div className="pass__stat">
              <span className="label">City</span>
              <span className="value">{detail.location}</span>
            </div>
            <div className="pass__stat">
              <span className="label">Rate / night</span>
              <span className="value">₹{formatPrice(detail.price)}</span>
            </div>
            <div className="pass__stat">
              <span className="label">Rating</span>
              <span className="value">★ {Number(detail.rating).toFixed(1)}</span>
            </div>
          </div>

          <div className="pass__body">
            <h3>About this stay</h3>
            <p>{detail.description}</p>
            <h3>Gallery</h3>
          </div>
          <div className="pass__gallery">
            {photos.map((p, i) => (
              <img
                key={i}
                src={p}
                alt={`${detail.name} photo ${i + 1}`}
                loading="lazy"
                onClick={() => window.open(p, "_blank")}
              />
            ))}
          </div>

          <div className="pass__footer">
            <span>GATE {(detail.location || "").slice(0, 3).toUpperCase()}</span>
            <span>SEAT {detail.id}A</span>
            <span>FARE&amp;STAY</span>
          </div>
        </div>
      </div>
    </div>
  );
}
