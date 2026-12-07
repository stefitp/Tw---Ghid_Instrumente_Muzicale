# MusicGuide

An interactive musical instruments catalog to organize and track practice goals.

## Data model

| Field | Type | Notes |
| :--- | :--- | :--- |
| name | text | required, max 100 chars |
| learned | boolean | toggled from the list, default false |
| family | fixed values | Strings, Winds, Percussion |
| category | relation | Acoustic, Electric, Digital (from week 10) |
| user | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Classical Guitar, active, Strings
2. Acoustic Piano, done, Strings
3. Alto Saxophone, active, Winds

## How to run
cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).

## AI usage
| Tool | Used for |
| :--- | :--- |
| Gemini | Project setup, initial HTML semantic layout, CSS variables and dark mode configuration, state management and event handling |

Details per stage: see the ai-log/ folder.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [ ] Stage 6: loading data from a mock API

## Verification table

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](README.md) | read |
| S1-R2 | AI usage section | [README.md#ai-usage](README.md#ai-usage) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](ai-log/etapa-01.md) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html#L10-L63](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/8ebce5d2dccec1f0c99eb202801179e05738b43b/index.html#L10-L63) | open the page |
| S1-R5 | finished card looks different | [style.css#L162-L165](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/8ebce5d2dccec1f0c99eb202801179e05738b43b/style.css#L162-L165) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css#L181-L185](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/8ebce5d2dccec1f0c99eb202801179e05738b43b/style.css#L181-L185) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css#L188-L197](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/8ebce5d2dccec1f0c99eb202801179e05738b43b/style.css#L188-L197) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [commit 8ebce5d](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/commit/8ebce5d2dccec1f0c99eb202801179e05738b43b) | commit history |

## Stage 2: data logic
Plain JavaScript, no DOM. instrumente.js holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Verification table - Stage 2

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S2-R1 | JS file linked, logs on page load | [index.html#L70](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/main/index.html#L70) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [instrumente.js#L4-L8](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/main/instrumente.js#L4-L8) | read |
| S2-R3 | list, count, search, add, toggle, delete | [instrumente.js#L11-L69](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/main/instrumente.js#L11-L69) | console output |
| S2-R4 | add rejects empty name and invalid tag | [instrumente.js#L37-L44](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/main/instrumente.js#L37-L44) | last 2 console lines |
| S2-R5 | original array unchanged after add | [instrumente.js#L86](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/blob/main/instrumente.js#L86) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](README.md), [ai-log/etapa-02.md](ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [commits](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/commits/main) | commit history |

## Stage 3: Vite and React project
The app now lives in frontend/, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## Verification table - Stage 3

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S3-R1 | npm run dev starts without errors | [frontend/package.json](frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx](frontend/src/App.jsx) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx](frontend/src/App.jsx) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md](README.md), [ai-log/etapa-03.md](ai-log/etapa-03.md) | read |
| S3-R7 | commit "Stage 3" pushed | [commit history](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/commits/main) | commit history |

## Stage 4: components
The list is rendered from the data, through two components:
- `InstrumentList` receives the whole array and renders one card per item
- `InstrumentCard` receives a single item through props and displays it

## Verification table - Stage 4

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](frontend/src/components/) | open folder |
| S4-R2 | card receives data through props | [frontend/src/components/InstrumentCard.jsx](frontend/src/components/InstrumentCard.jsx) | read |
| S4-R3 | map + key={id}, no console warnings | [frontend/src/components/InstrumentList.jsx](frontend/src/components/InstrumentList.jsx) | F12, Console |
| S4-R4 | message for empty list | [frontend/src/components/InstrumentList.jsx](frontend/src/components/InstrumentList.jsx) | set array to [] |
| S4-R5 | state changes the card look | [frontend/src/components/InstrumentCard.jsx](frontend/src/components/InstrumentCard.jsx) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](README.md), [ai-log/etapa-04.md](ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [commit history](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/commits/main) | commit history |

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode. Changes are lost on refresh, which is what stage 6 and stage 10 fix. 

## Verification table - Stage 5

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S5-R1 | list kept in useState, in App | [frontend/src/App.jsx](frontend/src/App.jsx) | read |
| S5-R2 | toggling changes state and card look | [frontend/src/App.jsx](frontend/src/App.jsx), [frontend/src/components/InstrumentCard.jsx](frontend/src/components/InstrumentCard.jsx) | click a checkbox |
| S5-R3 | delete removes the item | [frontend/src/App.jsx](frontend/src/App.jsx), [frontend/src/components/InstrumentCard.jsx](frontend/src/components/InstrumentCard.jsx) | click Delete |
| S5-R4 | header counter derived, not in state | [frontend/src/App.jsx](frontend/src/App.jsx) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [frontend/src/App.jsx](frontend/src/App.jsx) | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [frontend/src/App.jsx](frontend/src/App.jsx), [frontend/src/App.css](frontend/src/App.css) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](README.md), [ai-log/etapa-05.md](ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [commit history](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/commits/main) | commit history |


## Stage 6: data from a mock API
The list is served by json-server from db.json. The app fetches it on load and shows a loading state and an error state.

## Verification table - Stage 6

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S6-R1 | npm run api starts, route shows JSON | [frontend/package.json](frontend/package.json), [frontend/db.json](frontend/db.json) | open localhost:3001/instrumente |
| S6-R2 | data no longer in React code | [frontend/src/App.jsx](frontend/src/App.jsx) | read useState([]) |
| S6-R3 | loading message while waiting | [frontend/src/App.jsx](frontend/src/App.jsx) | --delay 4000 |
| S6-R4 | error message when API is down | [frontend/src/App.jsx](frontend/src/App.jsx) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [frontend/src/api.js](frontend/src/api.js), [frontend/.env.example](frontend/.env.example) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](README.md), [ai-log/etapa-06.md](ai-log/etapa-06.md) | read |
| S6-R7 | commit "Stage 6" pushed | [commit history](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/commits/main) | commit history |

## Stage 7: form and validation
Instruments can be added directly from the page using a controlled and validated form (`InstrumentForm.jsx`). Every change (add, toggle, delete) is sent to the mock API (`POST`, `PATCH`, `DELETE`) before updating the UI state, and `tw.json` along with `data-testid` attributes are configured for automated verification.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: interactive logic
- [x] Stage 3: component decomposition
- [x] Stage 4: state management and derived counters
- [x] Stage 5: CSS variables and theme toggle
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [ ] Stage 8: routing and detail page

## Verification Table - Stage 7
| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S7-R1 | controlled form: `value` + `onChange` on every field | `frontend/src/components/InstrumentForm.jsx` | read |
| S7-R2 | empty title shows an error, nothing is sent | `frontend/src/components/InstrumentForm.jsx` (`valideaza`) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | `frontend/src/App.jsx` (`handleAdd`), `frontend/src/api.js` | add, refresh |
| S7-R4 | toggle and delete survive refresh | `frontend/src/App.jsx` | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | `frontend/src/components/InstrumentForm.jsx` | `--delay 3000`; stop API and submit |
| S7-R6 | `tw.json` and the `data-testid` attributes from table 7.3 | `tw.json`, `frontend/src/components/InstrumentCard.jsx` | `querySelectorAll` in the console |
| S7-R7 | README Stage 7 section + AI log | `README.md`, `ai-log/etapa-07.md` | read |
| S7-R8 | commit `"Stage 7"` pushed | link to the commit | commit history |

## Stage 8: routing and detail page
Multi-page Single Page Application powered by React Router (`/` for the instrument list and creation form, `/instrumente/:id` for individual instrument details, `/despre` for the project overview and acoustic instrument encyclopedia, and `*` for the 404 Not Found page). Component and page styles were refactored into isolated CSS Modules (`*.module.css`), leaving only design tokens and shared utility classes in `index.css`.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: interactive logic
- [x] Stage 3: component decomposition
- [x] Stage 4: state management and derived counters
- [x] Stage 5: CSS variables and theme toggle
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [ ] Stage 9: own backend with Express

## Verification Table - Stage 8 

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S8-R1 | header navigation changes page without reload | `frontend/src/App.jsx`, `frontend/src/components/Layout.jsx` | click links, watch Network |
| S8-R2 | click on an item opens its detail page | `frontend/src/components/InstrumentCard.jsx`, `frontend/src/pages/InstrumentDetaliuPage.jsx` | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | `frontend/src/pages/InstrumentDetaliuPage.jsx` | refresh `/instrumente/1`, open `/instrumente/999` |
| S8-R4 | unknown URL shows the app 404 page | `frontend/src/App.jsx` (`path="*"`), `frontend/src/pages/NotFoundPage.jsx` | open `/ceva` |
| S8-R5 | each component has its `.module.css`; `index.css` only shared styles | `frontend/src/components`, `frontend/src/pages`, `frontend/src/index.css` | read |
| S8-R6 | `data-testid` attributes from tables 7.3 and 8.2; detail route `/<resource>/:id` | `Layout.jsx`, `InstrumentCard.jsx`, `InstrumentDetaliuPage.jsx`, `NotFoundPage.jsx` | `querySelector` in the console |
| S8-R7 | README Stage 8 section + AI log | `README.md`, `ai-log/etapa-08.md` | read |
| S8-R8 | commit `"Stage 8"` pushed | link to the commit | commit history |


## Stage 9: own backend
`json-server` is gone. The API is an Express server in `backend/`, with REST routes (`/instrumente`), server-side validation, centralized error handling, and CORS enabled for `http://localhost:5173`. Data is still kept in memory and resets on restart.

## How to run

cd backend && npm install && npm run dev    
cd frontend && npm install && npm run dev


## Verification Table - Stage 8 

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S9-R1 | `npm run dev` in `backend/` starts the API on 3001 | `backend/package.json`, `backend/src/server.js` | run it, open `/health` |
| S9-R2 | all five routes answer with the right codes | `backend/src/routes/instrumente.js` | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | `backend/src/validation.js` | POST with empty `nume` |
| S9-R4 | React app works with `json-server` removed | `frontend/package.json`, `frontend/src/api.js` | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | `backend/src/app.js` (`cors`) | open console |
| S9-R6 | README Stage 9 section + AI log | `README.md`, `ai-log/etapa-09.md` | read |
| S9-R7 | commit `"Stage 9"` pushed | link to the commit | commit history |


## Stage 10: MariaDB persistence and complete CRUD

The in-memory Express data store has been replaced with MariaDB running in Docker Compose.

The MusicGuide database contains three relational tables:
- `users`: demo user used in Stage 10; authentication will be implemented in Stage 11;
- `categorii`: Acoustic, Electric and Digital;
- `instrumente`: instrument name, family, learned status, category and owner.

The Express backend connects to MariaDB using `mysql2` and `dotenv`. All database operations use parameterized SQL queries. A `LEFT JOIN` retrieves the category name together with each instrument.

The React frontend supports complete CRUD operations:
- Create: add a new instrument;
- Read: display instruments from MariaDB;
- Update: edit instrument details and learning status;
- Delete: remove an instrument.

The instrument form supports category selection, and the detail page provides Edit and Delete actions.

### How to run

1. Start Docker Desktop.
2. In the repository root, copy `.env.example` to `.env` and configure the database passwords.
3. Start MariaDB:

```bash
docker compose up -d
```

4. In `backend/`, copy `.env.example` to `.env`. Use the same database credentials as in the root `.env`.
5. Install dependencies and start the backend:

```bash
cd backend
npm install
npm run dev
```

6. In a separate terminal, install dependencies and start the frontend:

```bash
cd frontend
npm install
npm run dev
```

The frontend is available at `http://localhost:5173`.
The backend API is available at `http://localhost:3001`.

### Status

- [x] Stage 1: static mockup
- [x] Stage 2: interactive logic
- [x] Stage 3: Vite and React project
- [x] Stage 4: component decomposition
- [x] Stage 5: state management and derived counters
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB persistence and complete CRUD
- [ ] Stage 11: authentication with JWT

### Verification Table - Stage 10

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S10-R1 | Three relational tables with primary keys and foreign keys | [database/schema.sql](database/schema.sql) | Inspect schema and run `SHOW TABLES` |
| S10-R2 | Data survives backend and database-container restarts | [docker-compose.yml](docker-compose.yml) | Add an instrument, restart backend and container, refresh |
| S10-R3 | Instrument list includes category name through LEFT JOIN | [instrumente.js](backend/src/routes/instrumente.js) | Open `/instrumente` and inspect the JSON response |
| S10-R4 | Add, edit, toggle and delete work in the UI | [InstrumentePage.jsx](frontend/src/pages/InstrumentePage.jsx), [InstrumentDetaliuPage.jsx](frontend/src/pages/InstrumentDetaliuPage.jsx) | Test each operation in the application |
| S10-R5 | SQL queries use parameters instead of client values | [instrumente.js](backend/src/routes/instrumente.js) | Inspect all SQL queries and their parameters |
| S10-R6 | Environment files are ignored and the application uses a dedicated database user | [.gitignore](.gitignore), [backend/.env.example](backend/.env.example) | Check `git status` and database connection settings |
| S10-R7 | Docker Compose starts the database and can reset it to initial data | [docker-compose.yml](docker-compose.yml), [schema.sql](database/schema.sql) | Run `docker compose down -v`, then `docker compose up -d` |
| S10-R8 | README and AI log document Stage 10 | [README.md](README.md), [etapa-10.md](ai-log/etapa-10.md) | Read both files |
| S10-R9 | Stage 10 commit is pushed to GitHub | [GitHub commits](https://github.com/stefitp/Tw---Ghid_Instrumente_Muzicale/commits/main) | Inspect commit history |



## Stage 11: authentication with JWT

MusicGuide now supports user registration, login and logout using JSON Web Tokens (JWT).

Passwords are securely stored as bcrypt hashes and are never returned to the frontend. After login or registration, the backend generates a JWT containing the authenticated user's ID and email.

The frontend uses an AuthContext to manage the current user and authentication state. The token is stored in localStorage and automatically included in protected API requests.

### Authentication and security

- Register: `POST /auth/register`
- Login: `POST /auth/login`
- Current user: `GET /auth/me`
- Logout: handled by the frontend by removing the stored token.
- Protected routes use the `requireAuth` middleware.
- Instrument ownership is enforced using `req.user.id`.
- Users can only view, create, update and delete their own instruments.
- Requests without a valid token receive `401 Unauthorized`.
- Access to another user's instrument returns `404 Not Found`.

### How to run

1. Start Docker Desktop and MariaDB:

```bash
docker compose up -d
```

2. Configure `backend/.env` using `backend/.env.example`. Make sure `JWT_SECRET` contains a random secret of at least 32 characters and `JWT_EXPIRES_IN` is configured.

3. Start the backend:

```bash
cd backend
npm install
npm run dev
```

4. In a separate terminal, start the frontend:

```bash
cd frontend
npm install
npm run dev
```

5. Open `http://localhost:5173`.

### Demo accounts

| Name | Email | Password |
| :--- | :--- | :--- |
| Ana Demo | ana@musicguide.local | parola123 |
| Bogdan Demo | bogdan@musicguide.local | parola123 |

### Status

- [x] Stage 1: static mockup
- [x] Stage 2: interactive logic
- [x] Stage 3: Vite and React project
- [x] Stage 4: component decomposition
- [x] Stage 5: state management and derived counters
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB persistence and complete CRUD
- [x] Stage 11: authentication with JWT

### Verification Table - Stage 11

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S11-R1 | Registration creates an account; password stored as bcrypt hash | `backend/src/routes/auth.js` | Inspect `users.parola_hash` in MariaDB |
| S11-R2 | Wrong password and unknown email return 401 with the same message | `backend/src/routes/auth.js` | Try incorrect password and unknown email |
| S11-R3 | Protected route returns 401 without a valid token | `backend/src/app.js`, `backend/src/middleware/auth.js` | Request `/instrumente` without a token |
| S11-R4 | Two users see different instrument lists | `backend/src/routes/instrumente.js` | Login as Ana and Bogdan |
| S11-R5 | Another user's instrument returns 404 on read, update and delete | `backend/src/routes/instrumente.js` | Use Ana's token on Bogdan's instrument |
| S11-R6 | `user_id` comes exclusively from `req.user.id` | `backend/src/routes/instrumente.js` | Inspect all CRUD queries |
| S11-R7 | Refresh keeps the session; logout closes it | `frontend/src/auth/AuthContext.jsx`, `frontend/src/api.js` | Refresh the page, then logout |
| S11-R8 | README Stage 11 section and AI log | `README.md`, `ai-log/etapa-11.md` | Read both files |
| S11-R9 | Stage 11 commit is pushed | GitHub commit history | Inspect commit history |
