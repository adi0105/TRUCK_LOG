import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import { ZoomIn, ZoomOut } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import { Card, Alert } from './ui'

// Fix Leaflet marker icons issue
import icon from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})
L.Marker.prototype.setIcon(DefaultIcon)

export default function MapView({ route }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const layerRef = useRef(null)
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    // Initialize map
    const map = L.map('map', {
      center: [39, -95],
      zoom: 4,
      zoomControl: false,
      attributionControl: true,
    })

    // Add dark theme tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    // Custom zoom controls
    const zoomControl = L.control.zoom({ position: 'bottomright' }).addTo(map)

    mapInstanceRef.current = map
    setMapReady(true)

    return () => {
      // Cleanup
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!mapReady || !mapInstanceRef.current) return

    const map = mapInstanceRef.current

    // Clear previous route
    if (layerRef.current) {
      layerRef.current.clearLayers()
    } else {
      layerRef.current = L.featureGroup().addTo(map)
    }

    // Draw new route
    if (route && route.length >= 2) {
      const latlngs = route.map(p => [p.lat, p.lng])

      // Polyline
      const polyline = L.polyline(latlngs, {
        color: '#06b6d4',
        weight: 3,
        opacity: 0.8,
        dashArray: '5, 5',
      })
      layerRef.current.addLayer(polyline)

      // Start marker
      const startMarker = L.circleMarker(latlngs[0], {
        radius: 8,
        color: '#10b981',
        fill: true,
        fillColor: '#10b981',
        fillOpacity: 0.8,
        weight: 2,
      }).bindPopup('<div class="text-sm font-semibold">Start Location</div>')
      layerRef.current.addLayer(startMarker)

      // End marker
      const endMarker = L.circleMarker(latlngs[latlngs.length - 1], {
        radius: 8,
        color: '#ef4444',
        fill: true,
        fillColor: '#ef4444',
        fillOpacity: 0.8,
        weight: 2,
      }).bindPopup('<div class="text-sm font-semibold">Destination</div>')
      layerRef.current.addLayer(endMarker)

      // Waypoints
      latlngs.slice(1, -1).forEach((ll, i) => {
        const marker = L.circleMarker(ll, {
          radius: 6,
          color: '#f59e0b',
          fill: true,
          fillColor: '#f59e0b',
          fillOpacity: 0.7,
          weight: 1,
        }).bindPopup(`<div class="text-sm font-semibold">Waypoint ${i + 1}</div>`)
        layerRef.current.addLayer(marker)
      })

      // Fit bounds
      map.fitBounds(layerRef.current.getBounds(), { padding: [50, 50] })
    }
  }, [route, mapReady])

  return (
    <Card className="p-0 overflow-hidden animate-fadeIn">
      <div className="relative w-full bg-slate-800" style={{ height: '500px' }}>
        <div id="map" style={{ width: '100%', height: '100%' }} ref={mapRef} />
        
        {!route || route.length < 2 ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="text-center">
              <p className="text-slate-300 text-lg font-semibold">Plan a trip to view the route</p>
              <p className="text-slate-500 text-sm mt-2">Route will be displayed here once calculated</p>
            </div>
          </div>
        ) : null}

        {/* Map Info Badge */}
        {route && route.length >= 2 && (
          <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-700 rounded-lg p-3 backdrop-blur-sm">
            <p className="text-xs text-slate-400 font-semibold">ROUTE OVERVIEW</p>
            <p className="text-sm text-slate-200 mt-1">
              {route.length} waypoints plotted
            </p>
          </div>
        )}
      </div>
    </Card>
  )
}

