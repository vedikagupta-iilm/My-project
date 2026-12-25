# QA Bug Ticketing & Collaboration System

## Structure
- `backend/` — Node.js + Express + SQLite (`node:sqlite`, zero native deps) auth API
- `frontend/` — Vite + React + Tailwind CSS v4 + React Router + Recharts

## Run
```bash
# Terminal 1 — backend (port 5000)
cd backend && npm install && npm start

# Terminal 2 — frontend (port 5173, proxies /api → 5000)
cd frontend && npm install && npm run dev
```

Open http://localhost:5173 — signup creates a real user in `backend/qa_ticketing.db`.

## Auth API
- `POST /api/auth/signup` — name, email, password, role → JWT + user
- `POST /api/auth/login` — email, password → JWT + user (audit-logged)
- `GET /api/auth/me` — Bearer token → current user
- `POST /api/auth/forgot-password` — simulated reset email
- `POST /api/auth/logout` — clears session
