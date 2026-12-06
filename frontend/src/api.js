
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// Functie comuna pentru cererile HTTP.
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    throw new Error(
      body.error || `Eroare server: ${res.status}`
    );
  }

  return res.status === 204 ? null : res.json();
}

// Preluare instrumente
export function fetchInstrumente() {
  return request("/instrumente");
}

// Preluare instrument dupa ID
export function fetchInstrument(id) {
  return request(`/instrumente/${id}`);
}

// Adaugare instrument
export function createInstrument(instrument) {
  return request("/instrumente", {
    method: "POST",
    body: JSON.stringify(instrument),
  });
}

// Modificare instrument
export function updateInstrument(id, changes) {
  return request(`/instrumente/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

// Stergere instrument
export function deleteInstrument(id) {
  return request(`/instrumente/${id}`, {
    method: "DELETE",
  });
}

// Preluare categorii
export function fetchCategorii() {
  return request("/categorii");
}
