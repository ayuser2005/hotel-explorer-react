# Fare & Stay — Hotel Explorer (React)

A React + Vite rebuild of the hotel search app, built on the public
**Hotel Search API**:

- API docs / playground: https://demohotelsapi.pythonanywhere.com/
- Base endpoint: https://demohotelsapi.pythonanywhere.com/hotels/

Same design system as the vanilla version (die-cut travel-tag hotel cards,
a "boarding pass" detail view), rebuilt as componentized React with a custom
data-fetching hook instead of hand-rolled DOM manipulation.

## Folder structure

```
hotel-explorer-react/
├── index.html                    # Vite entry HTML (fonts, meta)
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                  # React root
    ├── App.jsx                   # Top-level layout & wiring
    ├── api/
    │   └── hotelApi.js           # fetch wrapper around the Hotel Search API
    ├── hooks/
    │   └── useHotels.js          # filters/pagination state + data fetching
    ├── components/
    │   ├── Header.jsx
    │   ├── FilterSidebar.jsx
    │   ├── HotelGrid.jsx
    │   ├── HotelCard.jsx
    │   ├── Pagination.jsx
    │   ├── BoardingPassModal.jsx
    │   ├── EmptyState.jsx
    │   ├── Skeleton.jsx
    │   └── StatusBanner.jsx
    └── styles/
        └── index.css             # design tokens + all styling
```

`api/` (data access), `hooks/` (state/orchestration) and `components/`
(presentation) are kept separate so each has one job — if the API ever
changes shape, there's exactly one file to touch.

## Why a custom hook instead of a state library

`useHotels` owns filters, pagination, loading/error state, and the fetch
itself, including **aborting a stale in-flight request** whenever the
filters change again before it resolves — so a slow older response can
never overwrite a newer one. `App.jsx` and `FilterSidebar` stay simple
because all of that lives in one place.

## Running it

```bash
cd hotel-explorer-react
npm install
npm run dev       # starts a local dev server (with hot reload)
```

Then open the URL Vite prints (typically http://localhost:5173).

Other scripts:
```bash
npm run build      # production build to dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

## Features

- Live search by hotel name or city, city dropdown, price range, minimum
  rating slider, and sort (price/rating, asc/desc) — all mapped to the
  Hotel Search API's real query params (`search`, `location`, `min_price`,
  `max_price`, `min_rating`, `order_by`).
- Server-side pagination (`limit` / `skip`) with adjustable page size and
  Previous/Next controls.
- A "boarding pass" detail modal that calls `GET /hotels/{id}/` for the
  full record, with a graceful fallback to already-loaded list data if
  that call fails. Rendered conditionally (`{selectedHotel && <Modal/>}`)
  rather than toggled via CSS/`hidden`, so there's no risk of a hidden
  element's own `display` rule fighting the browser's default and leaving
  it visible when it shouldn't be.
- Loading skeletons, an empty state with one-click filter reset, and a
  friendly error banner if the API can't be reached.
- Responsive layout, visible keyboard focus states, keyboard support for
  opening a card (Enter/Space) and closing the modal (Escape).

## API reference used

| Purpose               | Request                                                        |
|------------------------|-----------------------------------------------------------------|
| List / search hotels  | `GET /hotels/?search=&location=&min_price=&max_price=&min_rating=&order_by=&limit=&skip=` |
| Single hotel           | `GET /hotels/{id}/`                                              |

All requests are read-only (`GET`).

## Notes

- Prices, ratings and photos are mock data served by the demo API, for
  demonstration only.
- If your network blocks the API host, the app shows an error banner in
  the results panel rather than failing silently.
