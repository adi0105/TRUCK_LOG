# Truck ELD Backend (Django)

Setup (macOS / zsh):

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API endpoint `POST /api/plan-trip/` accepts JSON and returns planned trip + segments and a mock route.

Allowlist for CORS: `http://localhost:5173` (Vite frontend)
