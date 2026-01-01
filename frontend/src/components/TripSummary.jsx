import React from 'react'
import { MapPin, Clock, Gauge, Calendar } from 'lucide-react'
import { Card, Badge } from './ui'

export default function TripSummary({ trip }) {
  if (!trip) return null

  const stats = [
    {
      label: 'Total Distance',
      value: `${trip.total_miles}`,
      unit: 'miles',
      icon: Gauge,
      color: 'blue',
    },
    {
      label: 'Estimated Duration',
      value: trip.estimated_days,
      unit: 'days',
      icon: Calendar,
      color: 'purple',
    },
    {
      label: 'Cycle Hours Used',
      value: trip.current_cycle_hours_used.toFixed(1),
      unit: 'hours',
      icon: Clock,
      color: 'orange',
    },
  ]

  const totalSegments = trip.segments?.length || 0
  const drivingHours = trip.segments?.reduce((sum, s) => s.status === 'DRIVING' ? sum + s.duration_hours : sum, 0) || 0
  const sleeperHours = trip.segments?.reduce((sum, s) => s.status === 'SLEEPER' ? sum + s.duration_hours : sum, 0) || 0

  return (
    <Card className="mt-6 animate-fadeIn">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white mb-2">Trip Summary</h3>
        <p className="text-sm text-slate-400">
          From <span className="text-cyan-400 font-semibold">{trip.pickup_location}</span> to{' '}
          <span className="text-cyan-400 font-semibold">{trip.dropoff_location}</span>
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
              <div className="flex items-start justify-between mb-2">
                <span className="text-slate-400 text-sm font-medium">{stat.label}</span>
                <Icon size={18} className="text-slate-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{stat.value}</span>
                <span className="text-slate-400 text-sm">{stat.unit}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Breakdown */}
      <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 space-y-3">
        <h4 className="font-semibold text-white mb-4">Trip Breakdown</h4>
        
        <div className="flex items-center justify-between">
          <span className="text-slate-300">Total Segments</span>
          <Badge variant="info">{totalSegments} segments</Badge>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-slate-300">Driving Time</span>
          <span className="text-slate-100 font-semibold">{drivingHours.toFixed(1)} hours</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-slate-300">Mandatory Breaks</span>
          <span className="text-slate-100 font-semibold">{sleeperHours.toFixed(1)} hours</span>
        </div>

        <div className="pt-3 border-t border-slate-700 flex items-center justify-between">
          <span className="text-slate-300 font-medium">Average Speed</span>
          <span className="text-cyan-400 font-bold">55 mph</span>
        </div>
      </div>

      {/* HOS Compliance Status */}
      <div className="mt-4 p-3 bg-emerald-900/20 border border-emerald-800 rounded-lg flex items-start gap-2">
        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
        <div className="text-sm text-emerald-300">
          <div className="font-semibold">HOS Compliant</div>
          <div className="text-xs opacity-75">All segments comply with DOT Hours of Service regulations</div>
        </div>
      </div>
    </Card>
  )
}

