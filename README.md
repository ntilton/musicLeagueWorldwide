# musicLeagueWorldwide

Monorepo starter for a React frontend and Django API backend.

## Structure
- `frontend/` React + Vite app
- `backend/` Django project (`config`) with API app (`api`)
- `docs/` project context and decision tracking
- `.github/copilot-instructions.md` persistent Copilot project guidance

## Local setup

### 1) Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on `http://localhost:5173`.

### 2) Backend
```bash
cd ..
.venv/bin/python -m pip install -r backend/requirements.txt
cd backend
../.venv/bin/python manage.py migrate
../.venv/bin/python manage.py runserver
```
API health endpoint: `http://127.0.0.1:8000/api/health/`

## First feature slice
- `GET /api/leagues/` lists leagues
- `POST /api/leagues/` creates a league with `name` and optional `description`

The frontend now includes a leagues list and create form that call the Django API.
