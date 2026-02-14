# Antigravity - School Management System

This is a full-stack MERN-like application (using SQLite instead of MongoDB) for managing student permissions roaming passes, and live monitoring.

## Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

## Installation

### 1. Backend Setup
Navigate to the `server` directory and install dependencies:
```bash
cd server
npm install
```

### 2. Frontend Setup
Navigate to the `client` directory and install dependencies:
```bash
cd ../client
npm install
```

## Running the Application

### 1. Start the Backend Server
This runs the API server on `http://localhost:5000`.
```bash
cd server
npm start
```
*(The database will be automatically seeded on the first run)*

### 2. Start the Frontend Client
This runs the React development server.
```bash
cd client
npm run dev
```
Open the link shown in the terminal (usually `http://localhost:5173`) to view the app.

## Default Login Credentials

| Role | Username | Password |
|------|----------|----------|
| **Head** | Abbas | PHANTOMBYTE@123 |
| **Admin** | admin | password123 |
| **Class Teacher** | teacher1a | password123 |
| **Roaming Teacher** | roaming_test | password123 |

## Key Features
- **Class Teacher Dashboard**: Manage students, upload photos, issue passes.
- **Roaming Teacher Dashboard**: Verify students via lookup, monitor active passes.
## Deployment

### Deploying to Netlify
The frontend is ready for Netlify deployment.
1. Connect this repository to Netlify.
2. The `client/netlify.toml` file automatically handles the build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
3. SPA routing is handled by `client/public/_redirects`.

---
Note: The backend currently uses SQLite and is designed for local or persistent server hosting. For a full cloud deployment, the backend might need to be hosted separately (e.g., on Render, Railway, or Heroku) and the `API_BASE_URL` in `client/src/config.js` should be updated to point to the production API.
