

const BASE_URL = "https://demohotelsapi.pythonanywhere.com/hotels/";


function buildQuery(params = {}) {
  const usp = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    usp.append(key, value);
  });
  const qs = usp.toString();
  return qs ? `?${qs}` : "";
}


export async function fetchHotels(filters = {}, { signal } = {}) {
  const url = `${BASE_URL}${buildQuery(filters)}`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Hotel API responded with status ${res.status}`);
  }
  return res.json();
}


export async function fetchHotelById(id, { signal } = {}) {
  const res = await fetch(`${BASE_URL}${id}/`, { signal });
  if (!res.ok) {
    throw new Error(`Hotel API responded with status ${res.status}`);
  }
  return res.json();
}
