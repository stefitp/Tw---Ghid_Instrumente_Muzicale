# Stage 9: AI log

## Tools
- Gemini

## Conversations
- [Conversation link](https://share.gemini.google/kjLYdPlkFuga) (Express REST API setup, server-side validation for `/instrumente`, CORS configuration, error parsing in `api.js`, and removal of `json-server`)

## Key requests
### 1. Setting up the Express backend and REST routes for `/instrumente`
- Asked: How to create a standalone Node.js + Express backend in `backend/` (with `"type": "module"`), separate `app.js` from `server.js`, and implement the five REST routes (`GET /instrumente`, `GET /instrumente/:id`, `POST /instrumente`, `PATCH /instrumente/:id`, `DELETE /instrumente/:id`) with in-memory storage.
- Got: Project structure (`backend/package.json`, `.env.example`, `.gitignore`, `src/server.js`, `src/app.js`, `src/routes/instrumente.js`), `gasesteIndex` helper for ID validation and 404 responses, and `/health` endpoint.
- Changed or rejected: Adapted the route prefix to `/instrumente`, initial seed data (`Classical Guitar`, `Acoustic Piano`, `Tenor Saxophone`, `Acoustic Drum Kit`), and Hungarian/Romanian error message (`"Instrumentul nu există"`).

### 2. Server-side validation and CORS configuration
- Asked: How to validate incoming `POST` and `PATCH` payloads on the server so invalid or extra fields are rejected, and how to allow requests from the Vite frontend (`http://localhost:5173`).
- Got: `backend/src/validation.js` with `parseId` and `valideazaInstrument` (whitelist for `nume`, `familie`, and `invatat`, matching `FAMILII = ["coarde", "suflat", "percutie"]`), plus `cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" })` and centralized error handling in `app.js`.
- Changed or rejected: Verified that `FAMILII` matches `frontend/src/constants.js` and `tw.json` so automated checks pass server validation.

### 3. Connecting the React frontend and removing `json-server`
- Asked: How to display server validation error messages in the React app and cleanly remove `json-server` from `frontend/`.
- Got: Updated `request()` in `frontend/src/api.js` to parse `body.error` on non-2xx responses, deleted `frontend/db.json`, removed `json-server` and the `api` script from `frontend/package.json`, and refreshed `package-lock.json` via `npm install`.
- Changed or rejected: Confirmed via `curl` (`200`, `201`, `400`, `404`, `204`) and browser console that all CRUD flows and video tutorial auto-mastery updates work against the Express server.

## What I learned / what did not work
Learned why browsers enforce Same-Origin Policy across different ports (`5173` vs `3001`) and how `Access-Control-Allow-Origin` headers configured via `cors()` resolve it on the server, why server-side validation and field whitelisting are essential even when the frontend validates forms, and how separating `app.js` from `server.js` keeps Express applications modular and testable.