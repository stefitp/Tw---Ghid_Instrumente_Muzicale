# Stage 11: AI log

## Tools
- Gemini

## Conversations
- [Gemini conversation](https://share.gemini.google/6Z9WAUEM74Gb) 
## Key requests

### 1. User registration, login and password hashing
- Asked: How can I implement user registration and login in my Express backend using MariaDB, bcryptjs, and jsonwebtoken? I need to validate user data, store passwords as bcrypt hashes, prevent duplicate email addresses, and generate JWT tokens after successful authentication.
- Got: The `/auth/register` and `/auth/login` endpoints, password hashing with bcrypt, password comparison during login, JWT generation, and the `/auth/me` endpoint for retrieving the authenticated user.
- Changed or rejected: Adapted the implementation to our existing database structure (`users`, `nume`, `email`, `parola_hash`) and kept the existing Ana and Bogdan demo accounts and their instruments.

### 2. JWT middleware and user data ownership
- Asked: How can I protect Express API routes using JWT middleware and ensure that each user can only access their own instruments? The user ID must come from the verified token, not from the request body or query parameters.
- Got: A `requireAuth` middleware that verifies JWT tokens, attaches the authenticated user to `req.user`, and returns `401` for missing or invalid tokens. The CRUD routes were updated to filter database operations using `req.user.id`.
- Changed or rejected: Adapted the implementation to the existing MusicGuide routes (`/instrumente`) and database fields. Preserved the existing CRUD functionality and ensured that accessing another user's instrument returns `404` instead of exposing its existence.

### 3. React authentication context and protected routes
- Asked: How can I integrate JWT authentication into my React application using React Router? I need an AuthContext, protected routes, login and registration pages, token persistence after refresh, and logout functionality.
- Got: `AuthContext.jsx`, `ProtectedRoute.jsx`, login and register pages, token management in `api.js`, and automatic authorization headers for protected API requests.
- Changed or rejected: Adapted the authentication pages and navigation to the existing MusicGuide design, preserving the dark/light theme, amber accents, existing layout, interactive piano, and instrument statistics. Added the logged-in user's name and a logout button without changing the existing visual structure.

## What I learned / what did not work

Learned how to securely store passwords using bcrypt hashes instead of plain text, how JWT authentication works, and how to protect backend routes using middleware. I also learned why the authenticated user's ID must come exclusively from the verified token (`req.user.id`) to prevent users from accessing or modifying someone else's data.

During testing, I verified registration, login, logout, session persistence after refresh, password validation, and data separation between Ana and Bogdan. I also tested that requests without a token return `401` and that reading, updating, or deleting another user's instrument returns `404`.

The main adaptation was integrating the authentication system into the existing MusicGuide project without replacing its database structure, CRUD functionality, or visual design.