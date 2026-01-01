# 🚚 Truck ELD Planner

A professional Electronic Logging Device (ELD) trip planner built with Django REST API and React + Vite. Plan truck routes with Hours of Service (HOS) compliance, manage trips, and visualize ELD logs.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.8+](https://img.shields.io/badge/python-3.8+-blue.svg)](https://www.python.org/downloads/)
[![Node 16+](https://img.shields.io/badge/node-16+-green.svg)](https://nodejs.org/)

## ✨ Features

### 🗺️ Route Planning
- Interactive map visualization with Leaflet
- Automatic distance calculations using Haversine formula
- Support for 8+ US cities
- Real-time route optimization

### ⏱️ Hours of Service (HOS) Compliance
- DOT-compliant trip planning engine
- Real-time ELD timeline visualization
- Automatic break scheduling (30-min after 8hrs, 34-hr reset)
- 11-hour daily driving limit, 14-hour on-duty window
- 70-hour cycle tracking and enforcement

### 📊 Trip Management
- Trip planning with comprehensive form validation
- Trip history tracking with metrics
- Distance and duration analytics
- Cycle hour management
- Fuel stop planning (every 900 miles)

### 🎨 Modern User Interface
- Professional dark theme with Tailwind CSS
- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Real-time form validation with error messages
- Loading states and skeleton screens
- Mobile hamburger menu

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm 8+

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/truck-eld.git
cd truck-eld
```

### 2. Backend Setup
```bash
cd backend

# Create virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
```

The backend runs at `http://localhost:8000`

### 3. Frontend Setup
Open a new terminal:
```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# VITE_API_BASE should be http://localhost:8000

# Start dev server
npm run dev
```

The frontend runs at `http://localhost:5173`

### 4. Open Application
Visit **http://localhost:5173** in your browser

## 📖 Documentation

Complete documentation is available:
- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute setup guide
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete installation & deployment
- **[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)** - Visual design guidelines
- **[frontend/README_NEW.md](frontend/README_NEW.md)** - Frontend documentation
- **[DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)** - Full documentation index

## 🏗️ Project Structure

```
truck-eld/
├── backend/                      # Django REST API
│   ├── core/                     # Main app
│   │   ├── models.py            # Trip & LogSegment models
│   │   ├── views.py             # API views with HOS logic
│   │   ├── serializers.py       # DRF serializers
│   │   └── urls.py              # API routes
│   ├── backend/                  # Project config
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── db.sqlite3                # SQLite database
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/                     # React + Vite
    ├── src/
    │   ├── components/           # React components
    │   │   ├── ui/              # Reusable UI components
    │   │   ├── TripForm.jsx
    │   │   ├── MapView.jsx
    │   │   ├── ELDLog.jsx
    │   │   ├── TripSummary.jsx
    │   │   └── TripHistory.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
```

## 📋 API Endpoints

### POST `/api/plan-trip/`
Plan a new trip with HOS compliance

**Request:**
```json
{
  "currentLocation": "New York, NY",
  "pickupLocation": "Chicago, IL",
  "dropoffLocation": "Los Angeles, CA",
  "currentCycleHoursUsed": 0
}
```

**Response:**
```json
{
  "trip": {
    "id": 1,
    "current_location": "New York, NY",
    "pickup_location": "Chicago, IL",
    "dropoff_location": "Los Angeles, CA",
    "total_miles": 2015.5,
    "estimated_days": 2,
    "current_cycle_hours_used": 0,
    "segments": [...],
    "created_at": "2026-01-01T12:00:00Z"
  },
  "route": [
    { "lat": 40.7128, "lng": -74.0060 },
    { "lat": 41.8781, "lng": -87.6298 },
    { "lat": 34.0522, "lng": -118.2437 }
  ]
}
```

### GET `/api/trips/`
Get recent trips history

**Response:**
```json
{
  "trips": [
    {
      "id": 1,
      "pickup_location": "Chicago, IL",
      "dropoff_location": "Los Angeles, CA",
      "total_miles": 2015.5,
      "estimated_days": 2,
      "created_at": "2026-01-01T12:00:00Z"
    }
  ]
}
```

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI framework
- **Vite 4.5** - Build tool & dev server
- **Tailwind CSS 3.4** - Utility-first CSS
- **Lucide React 0.263** - Icon library
- **Leaflet 1.9** - Interactive maps
- **Axios 1.6** - HTTP client

### Backend
- **Django 5.2** - Web framework
- **Django REST Framework** - API development
- **django-cors-headers** - CORS support
- **SQLite3** - Database

## 📝 Supported Cities

The application supports routing between these cities:
- New York, NY
- Chicago, IL
- Los Angeles, CA
- Denver, CO
- Dallas, TX
- Seattle, WA
- Houston, TX
- Phoenix, AZ

## 🧪 Testing the Application

### Example Trip
```
From: New York, NY
To: Los Angeles, CA
Distance: ~2,800 miles
Duration: ~2-3 days
Cycle Hours: 0
```

Plan this trip to see:
- Interactive route on the map
- Distance and time calculations
- ELD timeline with HOS compliance
- Trip metrics and statistics

## 🎨 UI Components

The application includes a complete component library:
- **Card** - Container component
- **Button** - Primary & secondary variants
- **Input** - Form inputs with validation and icons
- **Badge** - Status indicators
- **Alert** - Error/success notifications
- **Spinner** - Loading indicator
- **Skeleton** - Content placeholder

## 🚀 Deployment

### Frontend
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel, Netlify, or S3
```

### Backend
```bash
cd backend
python manage.py collectstatic
# Deploy with Gunicorn/ASGI on Heroku, Railway, or Docker
```

See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed deployment instructions.

## 📱 Responsive Design

- **Mobile** (<640px): Stack layout, hamburger menu
- **Tablet** (640-1024px): Two-column layout
- **Desktop** (>1024px): Three-section layout with full features

## ♿ Accessibility

- WCAG AA compliant
- Semantic HTML structure
- Keyboard navigation support
- Color contrast compliant
- Screen reader friendly

## 🔒 Security

- CORS properly configured
- Input validation on all endpoints
- Error message sanitization
- Environment variable protection
- Production-ready Django settings

## 🐛 Troubleshooting

### Backend won't start
```bash
# Kill existing process on port 8000
lsof -ti:8000 | xargs kill -9
python manage.py runserver
```

### Frontend shows blank page
1. Verify backend is running: `http://localhost:8000`
2. Check DevTools console for errors (F12)
3. Verify `VITE_API_BASE` in `.env`

### Missing dependencies
```bash
# Frontend
cd frontend && rm -rf node_modules && npm install

# Backend
source .venv/bin/activate && pip install -r requirements.txt
```

## 📚 Additional Documentation

- [QUICKSTART.md](QUICKSTART.md) - 5-minute quick start
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Complete setup guide
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Project overview
- [IMPROVEMENTS.md](IMPROVEMENTS.md) - Enhancement details
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) - Design guidelines
- [COMPLETION_CHECKLIST.md](COMPLETION_CHECKLIST.md) - Features list
- [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) - Documentation map

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For issues, questions, or suggestions:
- Open a [GitHub Issue](https://github.com/yourusername/truck-eld/issues)
- Check [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md)
- Review code comments and inline documentation

## 🎯 Roadmap

- [ ] User authentication & authorization
- [ ] Advanced trip analytics dashboard
- [ ] PDF/Excel export for trips
- [ ] Real-time GPS tracking
- [ ] Multiple route comparison
- [ ] Database migration to PostgreSQL
- [ ] Mobile app (React Native)
- [ ] Offline support with service workers

## 👨‍💻 Author

Created with ❤️ for professional truck logistics management.

## 🙏 Acknowledgments

- Built with modern web technologies
- HOS compliance based on DOT regulations
- Inspired by professional logistics software
- Community contributions welcome

---

**Last Updated**: January 2026  
**Version**: 1.0.0  
**Status**: Production Ready ✅

Start planning trips: Visit [http://localhost:5173](http://localhost:5173)
