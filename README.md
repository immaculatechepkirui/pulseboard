# PulseBoard

A full-stack user activity dashboard — browse users, view their posts, and create new ones — built as a portfolio project inspired by a real-world technical assessment.

## Project Structure
pulseboard/
├── pulseboard_backend/ # Express REST API
└── pulseboard_frontend/ # React (Vite) client

## Tech Stack

- **Backend:** Node.js, Express, CORS — in-memory data store (no database setup required)
- **Frontend:** React (Vite), Axios
- **Styling:** Custom CSS, design language inspired by [FinSense](https://finsense.co.ke/)

## Features

- Browse a list of 5 seeded users and view their full profile
- View each user's posts in a scrollable, expandable feed
- Create new posts with client- and server-side validation
- Skeleton loading states, error handling with retry, empty states
- Responsive layout (mobile, tablet, desktop)
- Keyboard-navigable, WCAG-conscious markup

## Prerequisites

- Node.js v18 or higher
- npm

## Setup & Run Locally

### Backend

```bash
cd pulseboard_backend
npm install
npm run dev
```

Runs on `http://localhost:5000`.

### Frontend

In a separate terminal:

```bash
cd pulseboard_frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`. Requires the backend to be running.

## Seed Data

Data is seeded automatically in memory on server start — no manual setup required. 5 users, 3 posts each. Restarting the backend resets to the original seed data (posts created during a session are not persisted).

## API Endpoints

| Method | Endpoint                     | Description                    |
|--------|-------------------------------|---------------------------------|
| GET    | `/api/users`                 | List all users                 |
| GET    | `/api/users/:userId`         | Get a single user               |
| GET    | `/api/users/:userId/posts`   | List a user's posts             |
| POST   | `/api/users/:userId/posts`   | Create a new post for a user    |

## Design Decisions & Trade-offs

- **In-memory data store** instead of a database — keeps setup to zero-config for reviewers, at the cost of data not persisting across server restarts. Acceptable trade-off for a demo/portfolio scope.
- **Component split** (`PostsFeed`, `NewPostForm`, `Skeleton`) rather than one large file — improves readability and makes each piece independently testable.
- **"Lifted state" refresh pattern** (`refreshKey`) instead of a global state library (Redux, Zustand) — the app's state needs are simple enough that adding a state management library would be over-engineering.

## Live Demo

- Frontend: _[to be added]_
- Backend API: _[to be added]_

## Author

Built by Immaculate Chepkirui — [GitHub](https://github.com/immaculatechepkirui)