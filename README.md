# Truck ELD Web App

This repository contains a Django REST backend and a Vite + React frontend for a simple Electronic Logging Device (ELD) trip planner.

Quick start

1) Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

2) Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` for the frontend and ensure the backend runs at `http://localhost:8000` (or update `VITE_API_BASE` in `.env`).

Notes & next steps
- To use Mapbox Directions, set `VITE_MAPBOX_TOKEN` in `.env` and I can add the route fetcher.
- The HOS planner is a pragmatic simulator — it may require enhancements for legal compliance in production.
