
export const API_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// Cheia folosita pentru salvarea token-ului
const TOKEN_KEY = "musicguide_token";

// Preluare token
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

// Salvare sau stergere token
export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

// Functie pentru iesirea automata la token invalid sau expirat
let onUnauthorized = () => {};

export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

// Functie comuna pentru cererile HTTP
async function request(path, options = {}) {
  const token = getToken();

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));

    // Daca token-ul este invalid sau expirat, inchidem sesiunea
    if (res.status === 401 && token && !path.startsWith("/auth/")) {
      onUnauthorized();
    }

    throw new Error(
      body.error || `Eroare server: ${res.status}`
    );
  }

  return res.status === 204 ? null : res.json();
}

// ========================================
// AUTENTIFICARE
// ========================================

// Login
export function login(email, parola) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, parola }),
  });
}

// Register
export function register(nume, email, parola) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ nume, email, parola }),
  });
}

// Utilizatorul curent
export function fetchMe() {
  return request("/auth/me");
}

// ========================================
// INSTRUMENTE
// ========================================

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

// ========================================
// CATEGORII
// ========================================

// Preluare categorii
export function fetchCategorii() {
  return request("/categorii");
}
