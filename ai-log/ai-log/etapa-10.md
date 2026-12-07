# Stage 10: AI log

## Tools
- Gemini

## Conversations
- [Gemini conversation](https://share.gemini.google/On5ipbHU7Jq4) – Assistance with implementing MariaDB persistence, Docker configuration, Express backend integration and complete CRUD functionality in the React frontend.

## Key requests

### 1. Database setup and persistence
- **Asked:** How to configure MariaDB using Docker Compose and connect the database to the project.
- **Got:** Guidance for configuring the database, creating the required tables and setting up the connection.
- **Changed or rejected:** Adapted the examples to the existing MusicGuide project structure and database entities.

### 2. Backend integration and CRUD operations
- **Asked:** How to connect the Express backend to MariaDB and implement the required API routes.
- **Got:** Examples using `mysql2`, parameterized SQL queries, category retrieval and CRUD operations for musical instruments.
- **Changed or rejected:** Adjusted the routes and queries to match the existing project.

### 3. Frontend integration and testing
- **Asked:** How to connect the React frontend to the new API and implement adding, editing and deleting instruments.
- **Got:** Guidance for integrating the API, displaying categories and implementing the CRUD interface.
- **Changed or rejected:** Adapted the components and styling to the existing MusicGuide interface.

## What I learned / what did not work

- How to use Docker Compose to run a MariaDB database.
- How to connect an Express backend to MariaDB using `mysql2`.
- How to use parameterized SQL queries to avoid SQL injection.
- How to implement complete CRUD operations.
- How to test data persistence after restarting the backend and database.   