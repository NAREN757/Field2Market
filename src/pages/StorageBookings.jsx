import React, { useState, useEffect } from 'react'
import { Warehouse, Calendar, ArrowRight } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { storageService } from '../services/dataService'
import { EmptyState } from '../components/LoadingSpinner'
import { Link } from 'react-router-dom'

function statusColor(s) {
  return { pending: 'badge-yellow', confirmed: 'badge-green', active: 'badge-blue', completed: 'badge-gray', rejected: 'badge-red' }[s] || 'badge-gray'
}

export default function StorageBookings() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    if (user) setBookings(storageService.getByFarmer(user.id))
  }, [user])

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Storage Bookings</h1>
            <p className="text-sm text-gray-500 mt-0.5">{bookings.length} booking{bookings.length !== 1 ? 's' : ''}</p>
          </div>
          <Link to="/storage-facilities" className="btn-primary"><Warehouse size={16} /> Find Storage</Link>
        </div>

        {bookings.length === 0 ? (
          <div className="card"><EmptyState icon={Warehouse} title="No storage bookings" description="Book storage facilities to protect your harvest." action={
            <Link to="/storage-facilities" className="btn-primary text-sm"><Warehouse size={14} /> Find Storage</Link>
          } /></div>
        ) : (
          <div className="space-y-4">
            {bookings.map(b => (
              <div key={b.id} className="card hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{b.warehouseName}</h3>
                      <span className={statusColor(b.status)}>{b.status}</span>
                    </div>
                    <p className="text-xs font-mono text-gray-400">Ref: {b.bookingRef}</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 text-sm">
                      <div><p className="text-gray-400 text-xs">Crop</p><p className="font-medium">{b.cropType}</p></div>
                      <div><p className="text-gray-400 text-xs">Quantity</p><p className="font-medium">{b.quantity} qt</p></div>
                      <div><p className="text-gray-400 text-xs">Duration</p><p className="font-medium">{b.duration} days</p></div>
                      <div><p className="text-gray-400 text-xs">Arrival</p><p className="font-medium">{b.arrivalDate}</p></div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Total Cost</p>
                    <p className="text-xl font-bold text-green-700">₹{b.totalCost?.toLocaleString()}</p>
                    <p className="text-xs text-gray-400 mt-1">Booked {b.createdAt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
