import React, { useState } from 'react'
import { Truck, Map, Clock, History, Menu, X } from 'lucide-react'
import TripForm from './components/TripForm'
import MapView from './components/MapView'
import ELDLog from './components/ELDLog'
import TripSummary from './components/TripSummary'
import TripHistory from './components/TripHistory'

export default function App() {
  const [tripData, setTripData] = useState(null)
  const [route, setRoute] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handlePlanTrip = (data, routeData) => {
    setTripData(data)
    setRoute(routeData)
  }

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-80 bg-slate-900 border-r border-slate-800 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 overflow-y-auto`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-slate-900/95 backdrop-blur border-b border-slate-800 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-cyan-500/20 rounded-lg">
              <Truck size={24} className="text-cyan-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Truck ELD</h1>
              <p className="text-xs text-slate-400">HOS Planner</p>
            </div>
          </div>
        </div>

        {/* Main Sidebar Content */}
        <div className="p-6">
          <TripForm onPlanned={handlePlanTrip} />
          <TripSummary trip={tripData} />
        </div>
      </aside>

      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed bottom-6 right-6 z-30 p-3 bg-cyan-500 hover:bg-cyan-600 rounded-full text-white shadow-lg transition-colors"
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <Map size={28} className="text-cyan-400" />
                Route Planner
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                {tripData ? `Planning route to ${tripData.dropoff_location}` : 'Create a new trip plan'}
              </p>
            </div>
            {tripData && (
              <div className="hidden md:flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-slate-500">Total Distance</p>
                  <p className="text-2xl font-bold text-cyan-400">{tripData.total_miles} mi</p>
                </div>
                <div className="w-px h-12 bg-slate-700" />
                <div className="text-right">
                  <p className="text-xs text-slate-500">Est. Duration</p>
                  <p className="text-2xl font-bold text-cyan-400">{tripData.estimated_days}d</p>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Content Grid */}
        <div className="flex-1 overflow-auto">
          <div className="p-6 space-y-6">
            {/* Map Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <MapView route={route} />
              </div>

              {/* Right Column - Trip History */}
              <div className="hidden lg:block">
                <TripHistory />
              </div>
            </div>

            {/* ELD Log Section */}
            <div>
              <ELDLog trip={tripData} />
            </div>

            {/* Mobile Trip History */}
            <div className="lg:hidden">
              <TripHistory />
            </div>
          </div>
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed md:hidden inset-0 bg-black/50 backdrop-blur-sm z-30 top-0"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
