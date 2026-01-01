import React, { useState } from 'react'
import { MapPin, Clock, AlertCircle } from 'lucide-react'
import axios from 'axios'
import { Card, Button, Input, Alert } from './ui'

export default function TripForm({ onPlanned }) {
  const [formData, setFormData] = useState({
    currentLocation: 'New York, NY',
    pickupLocation: 'Chicago, IL',
    dropoffLocation: 'Los Angeles, CA',
    cycleHours: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [validationErrors, setValidationErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const errors = {}
    if (!formData.currentLocation.trim()) errors.currentLocation = 'Current location is required'
    if (!formData.pickupLocation.trim()) errors.pickupLocation = 'Pickup location is required'
    if (!formData.dropoffLocation.trim()) errors.dropoffLocation = 'Dropoff location is required'
    if (formData.cycleHours < 0) errors.cycleHours = 'Cycle hours cannot be negative'
    if (formData.cycleHours >= 70) errors.cycleHours = 'Already at maximum cycle hours (70)'
    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const submit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!validateForm()) return

    setLoading(true)
    try {
      const base = import.meta.env.VITE_API_BASE || 'http://localhost:8000'
      const res = await axios.post(`${base}/api/plan-trip/`, {
        currentLocation: formData.currentLocation,
        pickupLocation: formData.pickupLocation,
        dropoffLocation: formData.dropoffLocation,
        currentCycleHoursUsed: Number(formData.cycleHours || 0),
      })
      if (onPlanned) onPlanned(res.data.trip, res.data.route)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to plan trip. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="animate-slideInLeft">
      <h2 className="text-2xl font-bold text-white mb-6">Plan Your Trip</h2>
      
      {error && (
        <Alert variant="error" title="Planning Error" className="mb-4">
          {error}
        </Alert>
      )}

      <form onSubmit={submit} className="space-y-4">
        <Input
          label="Current Location"
          name="currentLocation"
          value={formData.currentLocation}
          onChange={handleChange}
          icon={MapPin}
          placeholder="e.g., New York, NY"
          required
          error={validationErrors.currentLocation}
        />

        <Input
          label="Pickup Location"
          name="pickupLocation"
          value={formData.pickupLocation}
          onChange={handleChange}
          icon={MapPin}
          placeholder="e.g., Chicago, IL"
          required
          error={validationErrors.pickupLocation}
        />

        <Input
          label="Dropoff Location"
          name="dropoffLocation"
          value={formData.dropoffLocation}
          onChange={handleChange}
          icon={MapPin}
          placeholder="e.g., Los Angeles, CA"
          required
          error={validationErrors.dropoffLocation}
        />

        <Input
          label="Current Cycle Hours Used"
          name="cycleHours"
          type="number"
          min="0"
          max="69"
          value={formData.cycleHours}
          onChange={handleChange}
          icon={Clock}
          placeholder="0"
          error={validationErrors.cycleHours}
        />

        <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-3 flex gap-2 text-blue-300 text-sm">
          <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
          <span>HOS regulations: Max 11 hours driving, 14 hours on-duty per day, 70-hour cycle</span>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full mt-6"
          loading={loading}
          disabled={loading}
          size="lg"
        >
          {loading ? 'Planning Trip...' : 'Plan Trip'}
        </Button>
      </form>
    </Card>
  )
}

