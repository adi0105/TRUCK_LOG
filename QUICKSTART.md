# 🚀 Quick Start - 5 Minutes

Get the Truck ELD Planner running in just 5 minutes!

## Step 1: Backend Setup (2 minutes)

```bash
# Open Terminal 1
cd backend

# Create & activate virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
```

**Expected Output:**
```
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

## Step 2: Frontend Setup (2 minutes)

```bash
# Open Terminal 2
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

**Expected Output:**
```
  ➜  Local:   http://localhost:5173/
```

## Step 3: Open Application (1 minute)

Click or visit: **http://localhost:5173**

---

## 🎯 Test It Out

1. **Enter Trip Details:**
   - Current Location: `New York, NY`
   - Pickup: `Chicago, IL`
   - Dropoff: `Los Angeles, CA`
   - Cycle Hours: `0`

2. **Click "Plan Trip"**

3. **View Results:**
   - See route on interactive map
   - View trip summary (distance, duration)
   - Check ELD timeline for HOS compliance
   - Browse trip history

---

## ✅ Supported Cities

- New York, NY
- Chicago, IL
- Los Angeles, CA
- Denver, CO
- Dallas, TX
- Seattle, WA
- Houston, TX
- Phoenix, AZ

Try trips between any of these!

---

## 🐛 Quick Troubleshooting

### Backend won't start
```bash
# Kill existing process on port 8000
lsof -ti:8000 | xargs kill -9
python manage.py runserver
```

### Frontend shows blank page
1. Check backend is running: `http://localhost:8000`
2. Open DevTools (F12) and check console for errors
3. Clear browser cache: **Ctrl+Shift+Delete**

### Module not found error
```bash
# Frontend
cd frontend && rm -rf node_modules && npm install

# Backend
source .venv/bin/activate && pip install -r requirements.txt
```

---

## 📚 Full Documentation

- **Setup Guide**: [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **Improvements**: [IMPROVEMENTS.md](IMPROVEMENTS.md)
- **Checklist**: [COMPLETION_CHECKLIST.md](COMPLETION_CHECKLIST.md)
- **Frontend**: [frontend/README_NEW.md](frontend/README_NEW.md)

---

## 🎨 See the Design

The app features:
- Professional dark theme
- Fully responsive design
- Smooth animations
- Real-time form validation
- Interactive maps
- ELD compliance timeline
- Trip history tracking

---

## ⚡ What's Next?

### Customize
- Colors in `frontend/tailwind.config.js`
- Cities in `backend/core/views.py` (CITY_COORDS)
- API endpoints in `backend/core/urls.py`

### Deploy
- Frontend: `npm run build` then deploy to Vercel/Netlify
- Backend: Use Heroku, Railway, or your own server

### Extend
- Add user authentication
- Database improvements
- Advanced analytics
- Mobile app

---

## 💡 Pro Tips

1. **Save time**: Keep both terminals open side-by-side
2. **Hot reload**: Changes to files auto-reload in frontend
3. **Restart backend**: Changes to Python code need `Ctrl+C` then restart
4. **Debug**: Press `F12` to open DevTools, check Console and Network tabs
5. **Database**: Delete `db.sqlite3` and re-run `migrate` to reset

---

## 📞 Need Help?

Check the [full documentation](README_COMPLETE.md) for:
- Detailed setup instructions
- Architecture overview
- API documentation
- Troubleshooting guide
- Performance tips
- Security information

---

**Ready?** Let's go! 🚀

Backend → http://localhost:8000  
Frontend → http://localhost:5173
