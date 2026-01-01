# Truck ELD Frontend

A modern, responsive React + Vite application for planning truck routes and managing Hours of Service (HOS) compliance using Electronic Logging Device (ELD) logs.

## Features

✨ **Modern UI/UX**
- Clean, professional dark theme with Tailwind CSS
- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Accessible component library

📍 **Route Planning**
- Interactive map view with Leaflet
- Visual route markers (start, waypoints, destination)
- Route optimization based on HOS regulations
- Real-time distance and duration calculation

⏱️ **Hours of Service Tracking**
- Visual ELD timeline with 24-hour breakdown
- Daily segment status (Driving, On Duty, Off Duty, Sleeper)
- HOS compliance validation
- Automatic break scheduling per DOT regulations

📊 **Trip Analytics**
- Trip summary with key metrics
- Historical trip tracking
- Distance and time analytics
- Cycle hour management

## Tech Stack

- **React 18** - UI framework
- **Vite 4** - Build tool & dev server
- **Tailwind CSS 3** - Styling
- **Lucide React** - Icons
- **Leaflet** - Interactive maps
- **Axios** - HTTP client

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### Configuration

Edit `.env` to configure the API backend:

```env
VITE_API_BASE=http://localhost:8000
VITE_MAPBOX_TOKEN=  # Optional: for enhanced routing
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Card.jsx       # Card container
│   │   ├── Button.jsx     # Button with variants
│   │   ├── Input.jsx      # Form input with validation
│   │   ├── Badge.jsx      # Status badges
│   │   ├── Alert.jsx      # Alert notifications
│   │   ├── Spinner.jsx    # Loading spinner
│   │   └── Skeleton.jsx   # Loading skeleton
│   ├── TripForm.jsx       # Trip planning form
│   ├── MapView.jsx        # Interactive route map
│   ├── ELDLog.jsx         # HOS compliance timeline
│   ├── TripSummary.jsx    # Trip metrics display
│   └── TripHistory.jsx    # Previous trips list
├── App.jsx                # Main app layout
├── main.jsx               # Entry point
└── styles.css             # Global styles + Tailwind
```

## Key Components

### TripForm
- Input validation with real-time feedback
- Current location, pickup, and dropoff fields
- Cycle hours tracking
- Error handling and loading states

### MapView
- Leaflet-based interactive map
- Custom markers for route waypoints
- Zoom controls
- Route distance overlay

### ELDLog
- Visual 24-hour timeline per day
- Color-coded status bars
- Daily hour breakdown
- HOS compliance indicators

### TripSummary
- Total distance and duration
- Cycle hours progress
- Trip breakdown statistics
- Compliance status badge

## Styling

The application uses Tailwind CSS with custom components:

- **Colors**: Dark theme with cyan/teal accents
- **Spacing**: Consistent 4px grid
- **Typography**: Inter font family
- **Responsive**: Mobile-first approach

### Custom Classes

```css
.card          /* Styled container */
.btn-primary   /* Primary button */
.btn-secondary /* Secondary button */
.input-field   /* Styled input */
.badge         /* Status badges */
.badge-success /* Green variant */
.badge-warning /* Amber variant */
.badge-danger  /* Red variant */
```

## API Integration

The frontend communicates with the Django backend at:

- `POST /api/plan-trip/` - Plan a new trip
- `GET /api/trips/` - Fetch trip history

### Expected Trip Response

```json
{
  "trip": {
    "id": 1,
    "current_location": "New York, NY",
    "pickup_location": "Chicago, IL",
    "dropoff_location": "Los Angeles, CA",
    "total_miles": 2015,
    "estimated_days": 2,
    "current_cycle_hours_used": 0,
    "segments": [
      {
        "day_index": 1,
        "start_hour": 0,
        "duration_hours": 1,
        "status": "ON_DUTY"
      }
    ]
  },
  "route": [
    { "lat": 40.7128, "lng": -74.0060 },
    { "lat": 41.8781, "lng": -87.6298 },
    { "lat": 34.0522, "lng": -118.2437 }
  ]
}
```

## Performance Optimizations

- Code splitting with Vite
- Image optimization
- Lazy loading for components
- Efficient re-rendering with React hooks
- Minimal bundle size (~150KB gzipped)

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast WCAG AA compliant
- Form validation with clear error messages

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

## License

MIT License - see LICENSE file for details
