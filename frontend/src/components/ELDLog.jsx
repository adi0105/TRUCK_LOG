import React from 'react'
import { Card, Badge } from './ui'

const STATUS_COLORS = {
  'DRIVING': { bg: '#ef4444', label: 'Driving', variant: 'danger' },
  'ON_DUTY': { bg: '#f59e0b', label: 'On Duty', variant: 'warning' },
  'OFF_DUTY': { bg: '#64748b', label: 'Off Duty', variant: 'info' },
  'SLEEPER': { bg: '#10b981', label: 'Sleeper', variant: 'success' },
}

export default function ELDLog({ trip }) {
  if (!trip) {
    return (
      <Card className="text-center py-12">
        <p className="text-slate-400">Plan a trip to view the ELD log</p>
      </Card>
    )
  }

  const segments = trip.segments || []
  const days = {}
  segments.forEach(s => {
    days[s.day_index] = days[s.day_index] || []
    days[s.day_index].push(s)
  })

  const dayIndexes = Object.keys(days).map(k => Number(k)).sort((a, b) => a - b)

  const width = 24 * 20
  const heightPerDay = 80

  // Calculate summary stats for each day
  const getDayStats = (daySegments) => {
    let driving = 0, onDuty = 0, offDuty = 0, sleeper = 0
    daySegments.forEach(s => {
      switch (s.status) {
        case 'DRIVING': driving += s.duration_hours; break
        case 'ON_DUTY': onDuty += s.duration_hours; break
        case 'OFF_DUTY': offDuty += s.duration_hours; break
        case 'SLEEPER': sleeper += s.duration_hours; break
      }
    })
    return { driving, onDuty, offDuty, sleeper }
  }

  return (
    <Card className="animate-fadeIn">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Electronic Logging Device (ELD)</h2>
        <p className="text-slate-400 text-sm">HOS compliance timeline for your trip</p>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 p-4 bg-slate-800/50 rounded-lg">
        {Object.entries(STATUS_COLORS).map(([status, config]) => (
          <div key={status} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded"
              style={{ backgroundColor: config.bg }}
            />
            <span className="text-sm text-slate-300">{config.label}</span>
          </div>
        ))}
      </div>

      {/* Days */}
      <div className="space-y-6">
        {dayIndexes.map(dayIdx => {
          const daySegments = days[dayIdx]
          const stats = getDayStats(daySegments)
          
          return (
            <div key={dayIdx} className="bg-slate-800/30 rounded-lg p-4 border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">Day {dayIdx}</h3>
                  <p className="text-sm text-slate-400">24-hour timeline</p>
                </div>
                <div className="flex gap-2">
                  <div className="text-center px-3 py-1 bg-red-900/30 rounded">
                    <div className="text-xs text-slate-400">Driving</div>
                    <div className="text-sm font-semibold text-red-300">{stats.driving.toFixed(1)}h</div>
                  </div>
                  <div className="text-center px-3 py-1 bg-emerald-900/30 rounded">
                    <div className="text-xs text-slate-400">Sleeper</div>
                    <div className="text-sm font-semibold text-emerald-300">{stats.sleeper.toFixed(1)}h</div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <svg width="100%" height={heightPerDay} viewBox={`0 0 ${width} ${heightPerDay}`} className="bg-slate-900/50 rounded overflow-hidden">
                {/* Grid lines and hour markers */}
                {[...Array(25)].map((_, i) => (
                  <g key={`grid-${i}`}>
                    <line
                      x1={i * 20}
                      y1={0}
                      x2={i * 20}
                      y2={heightPerDay}
                      stroke="#334155"
                      strokeWidth="1"
                      opacity={i % 4 === 0 ? 0.5 : 0.2}
                    />
                    {i % 4 === 0 && (
                      <text
                        x={i * 20}
                        y={heightPerDay - 8}
                        fontSize="10"
                        fill="#94a3b8"
                        textAnchor="middle"
                      >
                        {i}h
                      </text>
                    )}
                  </g>
                ))}

                {/* Segments */}
                {daySegments.map((s, idx) => {
                  const x = (s.start_hour / 24) * width
                  const w = (s.duration_hours / 24) * width
                  const color = STATUS_COLORS[s.status]?.bg || '#888'
                  
                  return (
                    <g key={idx}>
                      <rect
                        x={x}
                        y={20}
                        width={Math.max(2, w)}
                        height={40}
                        rx={4}
                        fill={color}
                        opacity="0.9"
                      />
                      {w > 25 && (
                        <text
                          x={x + w / 2}
                          y={47}
                          fontSize="11"
                          fill="white"
                          textAnchor="middle"
                          fontWeight="500"
                        >
                          {s.duration_hours.toFixed(1)}h
                        </text>
                      )}
                    </g>
                  )
                })}
              </svg>

              {/* Hour breakdown */}
              <div className="mt-4 grid grid-cols-4 gap-2 text-xs">
                <div className="text-center">
                  <div className="text-slate-500">Driving</div>
                  <div className="font-semibold text-slate-200">{stats.driving.toFixed(1)}h</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-500">On Duty</div>
                  <div className="font-semibold text-slate-200">{stats.onDuty.toFixed(1)}h</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-500">Off Duty</div>
                  <div className="font-semibold text-slate-200">{stats.offDuty.toFixed(1)}h</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-500">Sleeper</div>
                  <div className="font-semibold text-slate-200">{stats.sleeper.toFixed(1)}h</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

