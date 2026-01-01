import React, { useEffect, useState } from 'react'
import { MapPin, Calendar, Gauge } from 'lucide-react'
import axios from 'axios'
import { Card, Skeleton, Alert } from './ui'

export default function TripHistory() {
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const base = import.meta.env.VITE_API_BASE || 'http://localhost:8000'
        const res = await axios.get(`${base}/api/trips/`)
        setTrips(res.data.trips || [])
      } catch (e) {
        setError('Failed to load trip history')
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Card className="mt-6 animate-fadeIn">
      <h3 className="text-xl font-bold text-white mb-4">Recent Trips</h3>

      {error && (
        <Alert variant="error" className="mb-4">
          {error}
        </Alert>
      )}

      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-16" count={3} />
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-slate-400">No trips yet. Plan your first trip above!</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:bg-slate-800 transition-colors group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={16} className="text-cyan-400 flex-shrink-0" />
                    <p className="text-sm text-slate-400">
                      {trip.pickup_location} <span className="text-slate-600">→</span> {trip.dropoff_location}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {formatDate(trip.created_at)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-xs">Distance</span>
                  <span className="font-semibold text-slate-200 text-sm">{trip.total_miles} mi</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-xs">Duration</span>
                  <span className="font-semibold text-slate-200 text-sm">{trip.estimated_days}d</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}

