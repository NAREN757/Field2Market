import React, { useState, useEffect } from 'react'
import { Truck, MapPin, CheckCircle, Circle, Clock, Package, ArrowRight } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import Modal from '../components/Modal'
import { useAuth } from '../context/AuthContext'
import { transportService } from '../services/dataService'
import { EmptyState } from '../components/LoadingSpinner'
import { Link } from 'react-router-dom'

const STATUS_STEPS = ['requested', 'confirmed', 'picked_up', 'in_transit', 'delivered']
const STATUS_LABELS = { requested: 'Requested', confirmed: 'Confirmed', picked_up: 'Picked Up', in_transit: 'In Transit', delivered: 'Delivered' }

function statusColor(s) {
  return { requested: 'badge-yellow', confirmed: 'badge-blue', picked_up: 'badge-blue', in_transit: 'badge-blue', delivered: 'badge-green', cancelled: 'badge-red' }[s] || 'badge-gray'
}

function ShipmentTracker({ booking }) {
  const currentIdx = STATUS_STEPS.indexOf(booking.status)
  return (
    <div className="mb-4">
      <div className="relative flex justify-between">
        {/* Line */}
        <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-200">
          <div className="h-full bg-green-600 transition-all" style={{ width: `${Math.max(0, (currentIdx / (STATUS_STEPS.length - 1)) * 100)}%` }} />
        </div>
        {STATUS_STEPS.map((step, i) => {
          const done = i <= currentIdx
          const current = i === currentIdx
          return (
            <div key={step} className="relative flex flex-col items-center gap-1 text-center z-10">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 transition-all ${done ? 'bg-green-600 border-green-600' : 'bg-white border-gray-300'}`}>
                {done ? <CheckCircle size={16} className="text-white" /> : <Circle size={16} className="text-gray-300" />}
              </div>
              <span className={`text-xs font-medium ${done ? 'text-green-700' : 'text-gray-400'} max-w-16 leading-tight`}>{STATUS_LABELS[step]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function TransportBookings() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])
  const [viewBooking, setViewBooking] = useState(null)

  const load = () => { if (user) setBookings(transportService.getByFarmer(user.id)) }
  useEffect(() => { load() }, [user])

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transport Bookings</h1>
            <p className="text-sm text-gray-500 mt-0.5">{bookings.length} booking{bookings.length !== 1 ? 's' : ''}</p>
          </div>
          <Link to="/transport-booking" className="btn-primary"><Truck size={16} /> Book Transport</Link>
        </div>

        {bookings.length === 0 ? (
          <div className="card"><EmptyState icon={Truck} title="No transport bookings" description="Book vehicles to transport your produce to markets." action={
            <Link to="/transport-booking" className="btn-primary text-sm"><Truck size={14} /> Book Transport</Link>
          } /></div>
        ) : (
          <div className="space-y-4">
            {bookings.map(b => (
              <div key={b.id} className="card hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{b.bookingRef}</h3>
                      <span className={statusColor(b.status)}>{STATUS_LABELS[b.status] || b.status}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={13} className="text-gray-400" />
                      <span>{b.pickupLocation}</span>
                      <ArrowRight size={13} className="text-gray-400" />
                      <span>{b.destination}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{b.vehicleNumber} • {b.driverName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Total Cost</p>
                    <p className="text-xl font-bold text-green-700">₹{b.totalCost?.toLocaleString()}</p>
                    <p className="text-xs text-gray-400 mt-1">{b.cropType} – {b.quantity} qt</p>
                  </div>
                </div>

                <ShipmentTracker booking={b} />

                <div className="flex gap-2 mt-3">
                  <button onClick={() => setViewBooking(b)} className="btn-ghost text-sm border border-gray-200 flex-1 justify-center"><Package size={14} /> View Details</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Detail Modal */}
        <Modal isOpen={!!viewBooking} onClose={() => setViewBooking(null)} title="Shipment Details" size="lg">
          {viewBooking && (
            <div className="space-y-4">
              <ShipmentTracker booking={viewBooking} />
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[['Ref', viewBooking.bookingRef], ['Vehicle', viewBooking.vehicleNumber], ['Driver', viewBooking.driverName], ['Crop', viewBooking.cropType], ['Quantity', `${viewBooking.quantity} qt`], ['Distance', `~${viewBooking.distance} km`], ['Pickup Date', viewBooking.pickupDate], ['Cost', `₹${viewBooking.totalCost?.toLocaleString()}`]].map(([k, v]) => (
                  <div key={k}><p className="text-xs text-gray-400">{k}</p><p className="font-medium text-gray-900">{v}</p></div>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Status History</p>
                <div className="space-y-2">
                  {viewBooking.statusHistory?.map((h, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="h-6 w-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <CheckCircle size={12} className="text-green-700" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{STATUS_LABELS[h.status] || h.status}</p>
                        <p className="text-xs text-gray-500">{h.note} • {h.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  )
}
