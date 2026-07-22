# Smart Task Manager

A full-stack task management app built on the MERN stack, with complete user authentication and per-user data isolation. Each user has their own private task list, protected end-to-end from signup through every CRUD action.

## Features

- **User authentication** — signup and login with hashed passwords (bcrypt) and JWT-based sessions
- **Protected routes** — all task routes require a valid token, verified via custom Express middleware
- **Per-user task ownership** — every task is scoped to its creator; users can only view, update, or delete their own tasks
- **Full CRUD** — create, read, update (mark complete), and delete tasks
- **Persistent sessions** — token stored in `localStorage`, so users stay logged in across refreshes
- **Logout** — clears session state and storage
- **Graceful error handling** — clear feedback for invalid logins, duplicate signups, and failed requests instead of silent failures or crashes
- **Custom UI** — paper-and-ink visual identity with monospace task indexing and bracket-style checkboxes

## Tech Stack

**Frontend:** React (hooks: `useState`, `useEffect`), fetch API, plain CSS
**Backend:** Node.js, Express.js
**Database:** MongoDB with Mongoose
**Auth:** bcrypt (password hashing), jsonwebtoken (JWT sessions)
**Other:** CORS, dotenv, Git/GitHub (feature branches + PR workflow)

## How Authentication Works

1. **Signup** — password is hashed with `bcrypt` before being saved; the raw password is never stored or returned in any response.
2. **Login** — the entered password is compared against the stored hash using `bcrypt.compare()`. On success, the server issues a signed JWT containing the user's ID.
3. **Protected requests** — the token is sent in the `Authorization: Bearer <token>` header on every task request. A custom `verifyToken` middleware validates the token before any protected route runs, and attaches the decoded user info to the request.
4. **Per-user data** — every task is stamped with an `owner` field (the user's ID) on creation. All read/update/delete queries are scoped to `{ owner: req.user.id }`, so no user can access another user's tasks — even by guessing a task ID.

## API Routes

| Method | Route | Protected | Description |
|---|---|---|---|
| POST | `/signup` | No | Create a new user account |
| POST | `/login` | No | Authenticate and receive a JWT |
| GET | `/tasks` | Yes | Get the logged-in user's tasks |
| POST | `/tasks` | Yes | Create a new task |
| PUT | `/tasks/:id` | Yes | Update a task (must be owned by the requester) |
| DELETE | `/tasks/:id` | Yes | Delete a task (must be owned by the requester) |

## Getting Started

### Backend
```bash
cd backend

npm install
```

Create a `.env` file in the `backend` folder:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

```bash

node index.js
```

### Frontend
```bash
cd frontend

npm install
npm run dev
```

## Project Status

Core build and authentication are complete and tested end-to-end (signup, login, logout, protected routes, per-user task ownership). Next up: a standalone project, **Study Buddy** — a MERN-stack matchmaking app for learners to find study partners on shared technologies.

npm run dev
