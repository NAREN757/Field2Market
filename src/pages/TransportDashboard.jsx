import React, { useState, useEffect } from 'react'
import { Truck, Package, Check, X, Eye, Plus, Edit2, MapPin } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import Modal from '../components/Modal'
import StatCard from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { mockVehicles } from '../data/mockData'
import { transportService } from '../services/dataService'
import { showToast } from '../components/Toast'
import { EmptyState } from '../components/LoadingSpinner'

const STATUS_LABELS = { requested: 'Requested', confirmed: 'Confirmed', picked_up: 'Picked Up', in_transit: 'In Transit', delivered: 'Delivered', rejected: 'Rejected' }

function statusColor(s) {
  return { requested: 'badge-yellow', confirmed: 'badge-blue', picked_up: 'badge-blue', in_transit: 'badge-blue', delivered: 'badge-green', rejected: 'badge-red' }[s] || 'badge-gray'
}

function VehicleForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || {
    vehicleNumber: '', vehicleType: 'Truck', capacity: '', unit: 'tonnes', pricePerKm: '',
    driverName: '', driverPhone: '', location: '', isAvailable: true
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.vehicleNumber.trim()) e.vehicleNumber = 'Required'
    if (!form.capacity || Number(form.capacity) <= 0) e.capacity = 'Enter valid capacity'
    if (!form.pricePerKm || Number(form.pricePerKm) <= 0) e.pricePerKm = 'Enter valid rate'
    if (!form.driverName.trim()) e.driverName = 'Required'
    if (!form.location.trim()) e.location = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSave({ ...form, capacity: Number(form.capacity), pricePerKm: Number(form.pricePerKm) })
  }

  const f = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })) }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Vehicle Number *</label>
          <input type="text" value={form.vehicleNumber} onChange={e => f('vehicleNumber', e.target.value)} className={`input-field ${errors.vehicleNumber ? 'border-red-400' : ''}`} placeholder="PB-10-XY-9999" />
          {errors.vehicleNumber && <p className="text-xs text-red-600 mt-1">{errors.vehicleNumber}</p>}
        </div>
        <div>
          <label className="label">Vehicle Type</label>
          <select value={form.vehicleType} onChange={e => f('vehicleType', e.target.value)} className="input-field">
            <option>Truck</option>
            <option>Mini Truck</option>
            <option>Refrigerated Truck</option>
            <option>Tractor Trailer</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Capacity (tonnes) *</label>
          <input type="number" value={form.capacity} onChange={e => f('capacity', e.target.value)} className={`input-field ${errors.capacity ? 'border-red-400' : ''}`} placeholder="10" />
          {errors.capacity && <p className="text-xs text-red-600 mt-1">{errors.capacity}</p>}
        </div>
        <div>
          <label className="label">Rate (₹/km) *</label>
          <input type="number" value={form.pricePerKm} onChange={e => f('pricePerKm', e.target.value)} className={`input-field ${errors.pricePerKm ? 'border-red-400' : ''}`} placeholder="45" />
          {errors.pricePerKm && <p className="text-xs text-red-600 mt-1">{errors.pricePerKm}</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Driver Name *</label>
          <input type="text" value={form.driverName} onChange={e => f('driverName', e.target.value)} className={`input-field ${errors.driverName ? 'border-red-400' : ''}`} placeholder="Gurpreet Singh" />
          {errors.driverName && <p className="text-xs text-red-600 mt-1">{errors.driverName}</p>}
        </div>
        <div>
          <label className="label">Driver Phone</label>
          <input type="tel" value={form.driverPhone} onChange={e => f('driverPhone', e.target.value)} className="input-field" placeholder="+91 98001 12345" />
        </div>
      </div>
      <div>
        <label className="label">Base Location *</label>
        <input type="text" value={form.location} onChange={e => f('location', e.target.value)} className={`input-field ${errors.location ? 'border-red-400' : ''}`} placeholder="Ludhiana, Punjab" />
        {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location}</p>}
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost flex-1 justify-center">Cancel</button>
        <button type="submit" className="btn-primary flex-1 justify-center">{initial?.id ? 'Update Vehicle' : 'Add Vehicle'}</button>
      </div>
    </form>
  )
}

export default function TransportDashboard({ defaultTab = 'requests' }) {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState(defaultTab)
  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem('agri_provider_vehicles')
    if (saved) return JSON.parse(saved)
    const defaults = mockVehicles.filter(v => v.providerId === 4)
    localStorage.setItem('agri_provider_vehicles', JSON.stringify(defaults))
    return defaults
  })
  const [bookings, setBookings] = useState([])
  const [viewBooking, setViewBooking] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editVehicle, setEditVehicle] = useState(null)

  useEffect(() => { setActiveTab(defaultTab) }, [defaultTab])

  const loadBookings = () => {
    const allBookings = transportService.getAll()
    setBookings(allBookings.filter(b => vehicles.some(v => v.id === b.vehicleId)))
  }

  useEffect(() => { loadBookings() }, [vehicles])

  const pendingCount = bookings.filter(b => b.status === 'requested').length
  const activeCount = bookings.filter(b => ['confirmed', 'picked_up', 'in_transit'].includes(b.status)).length

  const handleAction = (booking, action) => {
    if (action === 'confirm') {
      transportService.updateStatus(booking.id, 'confirmed', 'Driver confirmed the booking')
      showToast('Transport request confirmed!')
    } else if (action === 'reject') {
      transportService.updateStatus(booking.id, 'rejected', 'Driver rejected the booking')
      showToast('Transport request rejected.', 'info')
    } else {
      const nextStatuses = { confirmed: 'picked_up', picked_up: 'in_transit', in_transit: 'delivered' }
      const notes = { picked_up: 'Cargo picked up from farm', in_transit: 'En route to destination', delivered: 'Delivered successfully' }
      const next = nextStatuses[booking.status]
      if (next) {
        transportService.updateStatus(booking.id, next, notes[next])
        showToast(`Status updated to ${STATUS_LABELS[next]}!`)
      }
    }
    loadBookings()
    setViewBooking(null)
  }

  const toggleVehicleAvailability = (id) => {
    const updated = vehicles.map(v => v.id === id ? { ...v, isAvailable: !v.isAvailable } : v)
    setVehicles(updated)
    localStorage.setItem('agri_provider_vehicles', JSON.stringify(updated))
    showToast('Vehicle availability updated!')
  }

  const handleSaveVehicle = (data) => {
    let updated
    if (editVehicle) {
      updated = vehicles.map(v => v.id === editVehicle.id ? { ...v, ...data } : v)
      showToast('Vehicle updated!')
    } else {
      const newV = {
        ...data,
        id: Date.now(),
        providerId: user?.id || 4,
        amenities: ['GPS Tracking', 'Covered Body'],
        imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&q=80',
      }
      updated = [...vehicles, newV]
      showToast('Vehicle added!')
    }
    setVehicles(updated)
    localStorage.setItem('agri_provider_vehicles', JSON.stringify(updated))
    setModalOpen(false)
    setEditVehicle(null)
  }

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transport Provider Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {user?.name}!</p>
          </div>
          <button onClick={() => { setEditVehicle(null); setModalOpen(true) }} className="btn-primary self-start sm:self-auto">
            <Plus size={16} /> Register Vehicle
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="My Vehicles" value={vehicles.length} icon={Truck} iconBg="bg-orange-500" />
          <StatCard title="Pending Requests" value={pendingCount} icon={Package} iconBg="bg-amber-500" />
          <StatCard title="Active Deliveries" value={activeCount} icon={Truck} iconBg="bg-blue-600" />
          <StatCard title="Completed" value={bookings.filter(b => b.status === 'delivered').length} icon={Truck} iconBg="bg-green-700" />
        </div>

        <div className="flex border-b border-gray-200 mb-6 gap-1">
          {[['requests', 'Transport Requests'], ['vehicles', 'My Vehicles'], ['deliveries', 'Active Deliveries']].map(([k, l]) => (
            <button key={k} onClick={() => setActiveTab(k)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === k ? 'border-green-700 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              {l} {k === 'requests' && pendingCount > 0 && <span className="ml-1.5 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">{pendingCount}</span>}
            </button>
          ))}
        </div>

        {activeTab === 'requests' && (
          <div>
            {bookings.length === 0 ? (
              <div className="card"><EmptyState icon={Package} title="No requests yet" description="Transport requests from farmers will appear here." /></div>
            ) : (
              <div className="space-y-4">
                {bookings.map(b => (
                  <div key={b.id} className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{b.bookingRef}</h3>
                        <span className={statusColor(b.status)}>{STATUS_LABELS[b.status] || b.status}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600 mb-1">
                        <MapPin size={12} className="text-gray-400" />
                        {b.pickupLocation} → {b.destination}
                      </div>
                      <p className="text-xs text-gray-500">{b.cropType} – {b.quantity} qt • Pickup: {b.pickupDate}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Cost</p>
                        <p className="font-bold text-green-700">₹{b.totalCost?.toLocaleString()}</p>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => setViewBooking(b)} className="p-2 hover:bg-gray-100 rounded-lg"><Eye size={15} /></button>
                        {b.status === 'requested' && (
                          <>
                            <button onClick={() => handleAction(b, 'confirm')} className="btn-primary text-xs py-1.5 px-3"><Check size={13} /> Accept</button>
                            <button onClick={() => handleAction(b, 'reject')} className="btn-danger text-xs py-1.5 px-3"><X size={13} /></button>
                          </>
                        )}
                        {['confirmed', 'picked_up', 'in_transit'].includes(b.status) && (
                          <button onClick={() => handleAction(b, 'next')} className="btn-primary text-xs py-1.5 px-3">Update Status</button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'vehicles' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {vehicles.map(v => (
              <div key={v.id} className="card">
                <div className="rounded-lg overflow-hidden h-32 mb-3">
                  <img src={v.imageUrl} alt={v.vehicleType} className="w-full h-full object-cover" />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold">{v.vehicleType}</h3>
                    <p className="text-xs font-mono text-gray-500">{v.vehicleNumber}</p>
                  </div>
                  <span className={v.isAvailable ? 'badge-green' : 'badge-red'}>{v.isAvailable ? 'Available' : 'Busy'}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div className="bg-gray-50 rounded p-2"><p className="text-gray-400">Capacity</p><p className="font-semibold">{v.capacity} {v.unit}</p></div>
                  <div className="bg-gray-50 rounded p-2"><p className="text-gray-400">Rate</p><p className="font-semibold">₹{v.pricePerKm}/km</p></div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-ghost text-xs flex-1 justify-center border border-gray-200" onClick={() => { setEditVehicle(v); setModalOpen(true) }}><Edit2 size={13} /> Edit</button>
                  <button className="btn-primary text-xs flex-1 justify-center" onClick={() => toggleVehicleAvailability(v.id)}>Toggle Status</button>
                </div>
              </div>
            ))}
            <div onClick={() => { setEditVehicle(null); setModalOpen(true) }} className="card border-dashed border-2 border-gray-200 flex flex-col items-center justify-center gap-2 min-h-48 cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all">
              <div className="p-3 bg-gray-100 rounded-full"><Plus size={24} className="text-gray-400" /></div>
              <p className="text-sm font-medium text-gray-500">Add New Vehicle</p>
            </div>
          </div>
        )}

        {activeTab === 'deliveries' && (
          <div className="space-y-4">
            {bookings.filter(b => ['confirmed', 'picked_up', 'in_transit'].includes(b.status)).length === 0 ? (
              <div className="card"><EmptyState icon={Truck} title="No active deliveries" description="Active deliveries will appear here." /></div>
            ) : (
              bookings.filter(b => ['confirmed', 'picked_up', 'in_transit'].includes(b.status)).map(b => (
                <div key={b.id} className="card">
                  <div className="flex justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{b.bookingRef}</h3>
                      <p className="text-sm text-gray-600">{b.pickupLocation} → {b.destination}</p>
                    </div>
                    <span className={statusColor(b.status)}>{STATUS_LABELS[b.status]}</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleAction(b, 'next')} className="btn-primary text-sm flex-1 justify-center">Update to Next Status</button>
                    <button onClick={() => setViewBooking(b)} className="btn-ghost text-sm border border-gray-200 px-3"><Eye size={15} /></button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        <Modal isOpen={!!viewBooking} onClose={() => setViewBooking(null)} title="Shipment Details">
          {viewBooking && (
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                {[['Ref', viewBooking.bookingRef], ['Vehicle', viewBooking.vehicleNumber], ['Pickup', viewBooking.pickupLocation], ['Destination', viewBooking.destination], ['Crop', viewBooking.cropType], ['Qty', `${viewBooking.quantity} qt`], ['Pickup Date', viewBooking.pickupDate], ['Cost', `₹${viewBooking.totalCost?.toLocaleString()}`]].map(([k, v]) => (
                  <div key={k}><p className="text-xs text-gray-400">{k}</p><p className="font-medium">{v}</p></div>
                ))}
              </div>
              {viewBooking.status === 'requested' && (
                <div className="flex gap-3 pt-2">
                  <button onClick={() => handleAction(viewBooking, 'confirm')} className="btn-primary flex-1 justify-center"><Check size={15} /> Accept</button>
                  <button onClick={() => handleAction(viewBooking, 'reject')} className="btn-danger flex-1 justify-center"><X size={15} /> Reject</button>
                </div>
              )}
            </div>
          )}
        </Modal>

        <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditVehicle(null) }} title={editVehicle ? 'Edit Vehicle' : 'Register New Vehicle'} size="lg">
          <VehicleForm initial={editVehicle} onSave={handleSaveVehicle} onCancel={() => { setModalOpen(false); setEditVehicle(null) }} />
        </Modal>
      </div>
    </DashboardLayout>
  )
}
