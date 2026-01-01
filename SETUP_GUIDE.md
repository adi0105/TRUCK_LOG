# 🚀 Truck ELD Setup & Deployment Guide

## Complete Installation & Deployment Guide

### Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Project Structure](#project-structure)
3. [Running the Application](#running-the-application)
4. [Troubleshooting](#troubleshooting)
5. [Production Deployment](#production-deployment)

---

## Local Development Setup

### System Requirements
- **macOS/Linux/Windows**: Any OS with Python and Node.js
- **Python**: 3.8 or higher
- **Node.js**: 16 or higher
- **npm**: 8 or higher (comes with Node.js)

### Step 1: Clone & Navigate

```bash
cd /Users/aditya/Desktop/yuvraj/myProjects/Truck_log
```

### Step 2: Backend Setup

#### 2a. Create Virtual Environment

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate  # macOS/Linux
# OR
.venv\Scripts\activate     # Windows
```

#### 2b. Install Dependencies

```bash
pip install -r requirements.txt
```

#### 2c. Run Migrations

```bash
python manage.py migrate
```

#### 2d. Start Backend Server

```bash
python manage.py runserver
```

**Output:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

### Step 3: Frontend Setup

In a **new terminal**:

```bash
cd frontend
npm install
```

#### 3a. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_BASE=http://localhost:8000
VITE_MAPBOX_TOKEN=  # Optional
```

#### 3b. Start Frontend Server

```bash
npm run dev
```

**Output:**
```
  VITE v4.5.0  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

### Step 4: Open Application

Visit: **http://localhost:5173**

---

## Project Structure

```
Truck_log/
├── backend/
│   ├── .venv/                    # Virtual environment
│   ├── db.sqlite3                # SQLite database
│   ├── manage.py                 # Django CLI
│   ├── requirements.txt           # Python dependencies
│   ├── server.pid                # Server process ID
│   │
│   ├── backend/                  # Django project config
│   │   ├── __pycache__/
│   │   ├── asgi.py              # ASGI config
│   │   ├── settings.py          # Django settings
│   │   ├── urls.py              # URL routing
│   │   └── wsgi.py              # WSGI config
│   │
│   └── core/                     # Main app
│       ├── __pycache__/
│       ├── migrations/           # Database migrations
│       ├── admin.py             # Django admin
│       ├── apps.py              # App config
│       ├── models.py            # Data models
│       ├── serializers.py       # DRF serializers
│       ├── urls.py              # API URLs
│       └── views.py             # API views
│
└── frontend/
    ├── node_modules/             # NPM packages
    ├── public/                    # Static files
    ├── src/
    │   ├── components/
    │   │   ├── ui/               # Reusable components
    │   │   │   ├── Alert.jsx
    │   │   │   ├── Badge.jsx
    │   │   │   ├── Button.jsx
    │   │   │   ├── Card.jsx
    │   │   │   ├── Input.jsx
    │   │   │   ├── Skeleton.jsx
    │   │   │   ├── Spinner.jsx
    │   │   │   └── index.js
    │   │   ├── ELDLog.jsx        # ELD timeline
    │   │   ├── MapView.jsx       # Route map
    │   │   ├── TripForm.jsx      # Trip planner
    │   │   ├── TripHistory.jsx   # Past trips
    │   │   └── TripSummary.jsx   # Trip stats
    │   │
    │   ├── App.jsx               # Main app
    │   ├── main.jsx              # Entry point
    │   └── styles.css            # Global styles
    │
    ├── .env                      # Environment config
    ├── .env.example              # Example env
    ├── index.html                # HTML template
    ├── package.json              # NPM config
    ├── postcss.config.js         # PostCSS config
    ├── tailwind.config.js        # Tailwind config
    ├── vite.config.js            # Vite config
    └── README_NEW.md             # Frontend docs
```

---

## Running the Application

### Option 1: Development Mode (Recommended)

**Terminal 1 - Backend:**
```bash
cd backend
source .venv/bin/activate
python manage.py runserver
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Then open: **http://localhost:5173**

### Option 2: Production Build

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

**Backend:**
```bash
cd backend
python -m gunicorn backend.wsgi
# Or use your production WSGI server
```

---

## Troubleshooting

### Backend Issues

#### ❌ ModuleNotFoundError: No module named 'rest_framework'

**Solution:**
```bash
source .venv/bin/activate
pip install -r requirements.txt
```

#### ❌ Port 8000 already in use

**Solution - macOS/Linux:**
```bash
lsof -ti:8000 | xargs kill -9
python manage.py runserver
```

**Solution - Windows:**
```bash
netstat -ano | findstr :8000
taskkill /PID <PID> /F
python manage.py runserver
```

#### ❌ Database migration errors

**Solution:**
```bash
python manage.py migrate --run-syncdb
python manage.py migrate
```

---

### Frontend Issues

#### ❌ npm: command not found

**Solution:**
- Install Node.js from https://nodejs.org
- Verify: `node --version` and `npm --version`

#### ❌ Module not found errors

**Solution:**
```bash
rm -rf node_modules
npm install
```

#### ❌ Port 5173 already in use

**Solution - macOS/Linux:**
```bash
lsof -ti:5173 | xargs kill -9
npm run dev
```

#### ❌ Blank page or 404 errors

**Check:**
1. Backend is running (`http://localhost:8000` loads)
2. `.env` has correct `VITE_API_BASE`
3. Check browser console for errors (F12)

---

### API Connection Issues

#### ❌ CORS errors in console

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution - Backend (settings.py):**
```python
CORS_ALLOWED_ORIGINS = [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://yourdomain.com',
]
```

Restart backend: `python manage.py runserver`

#### ❌ Failed to plan trip

**Check:**
```bash
# Verify backend is running
curl http://localhost:8000/api/trips/

# Check frontend console (F12)
# Look for error messages
```

---

### Map Not Displaying

#### ❌ Map container error

**Solution:**
1. Check console for Leaflet errors (F12)
2. Verify MapView component mounts correctly
3. Check `public/` folder has Leaflet resources

**Debug:**
```javascript
// In browser console
console.log(L) // Should show Leaflet library
```

---

## Production Deployment

### 1. Frontend Deployment (Vercel/Netlify)

```bash
# Build optimized bundle
cd frontend
npm run build

# Output: dist/ folder ready for deployment
```

**Deploy to Vercel:**
```bash
npm install -g vercel
vercel
```

**Or deploy to Netlify:**
- Drag & drop `dist/` folder to netlify.com

### 2. Backend Deployment (Heroku/Railway)

**Requirements:**
```bash
pip install gunicorn
pip freeze > requirements.txt
```

**Procfile:**
```
web: gunicorn backend.wsgi --log-file -
```

**Deploy to Heroku:**
```bash
heroku login
heroku create your-app-name
git push heroku main
heroku run python manage.py migrate
```

### 3. Environment Configuration

**Backend (.env):**
```env
DEBUG=False
SECRET_KEY=your-secret-key-here
ALLOWED_HOSTS=yourdomain.com,api.yourdomain.com
DATABASE_URL=postgres://user:password@host/dbname
CORS_ALLOWED_ORIGINS=https://yourdomain.com
```

**Frontend (.env):**
```env
VITE_API_BASE=https://api.yourdomain.com
VITE_MAPBOX_TOKEN=your-mapbox-token
```

---

## Performance Optimization

### Frontend
- ✅ Vite provides optimized production build
- ✅ Tree-shaking removes unused code
- ✅ Code splitting for faster loading
- ✅ CSS minification included

### Backend
- ✅ Use database indexes
- ✅ Cache trip calculations
- ✅ Use Redis for session caching
- ✅ Enable gzip compression

---

## Security Best Practices

### Frontend
- [ ] Never commit `.env` with real tokens
- [ ] Use HTTPS in production
- [ ] Validate all user inputs
- [ ] Implement rate limiting

### Backend
- [ ] Set `DEBUG=False` in production
- [ ] Use strong `SECRET_KEY`
- [ ] Enable HTTPS/SSL
- [ ] Validate all API requests
- [ ] Use environment variables for secrets

---

## Monitoring & Logs

### View Backend Logs
```bash
# Terminal 1: Stop backend (Ctrl+C)
python manage.py runserver 2>&1 | tee server.log

# View errors
tail -f server.log
```

### View Frontend Errors
- Open browser DevTools: **F12** or **Cmd+Option+I**
- Check **Console** tab for JavaScript errors
- Check **Network** tab for API failures

---

## Common Commands

### Backend
```bash
# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Clear database
python manage.py flush

# Shell access
python manage.py shell

# Collect static files
python manage.py collectstatic
```

### Frontend
```bash
# Install packages
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Clean cache
rm -rf node_modules .cache
npm install
```

---

## Next Steps

1. **Test the application** with sample data
2. **Customize** colors in `tailwind.config.js`
3. **Add more cities** to `CITY_COORDS` in `backend/core/views.py`
4. **Deploy** to production
5. **Monitor** performance and errors

---

## Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Leaflet.js](https://leafletjs.com/)
- [Vite Guide](https://vitejs.dev/)

---

**Need Help?**
- Check the [troubleshooting](#troubleshooting) section
- Review error messages in console (F12)
- Check backend logs in terminal
- Read component documentation in code comments

---

**Last Updated**: January 2026
