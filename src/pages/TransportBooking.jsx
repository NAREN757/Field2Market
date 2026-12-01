import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Truck, MapPin, User, Phone, Package, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import PublicLayout from '../layouts/PublicLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import Modal from '../components/Modal'
import { useAuth } from '../context/AuthContext'
import { mockVehicles, CROP_TYPES } from '../data/mockData'
import { transportService, notificationService } from '../services/dataService'
import { showToast } from '../components/Toast'
import { EmptyState } from '../components/LoadingSpinner'

function BookingForm({ vehicle, onBook, onCancel }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ pickupLocation: '', destination: '', cropType: '', quantity: '', pickupDate: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.pickupLocation.trim()) e.pickupLocation = 'Required'
    if (!form.destination.trim()) e.destination = 'Required'
    if (!form.cropType) e.cropType = 'Required'
    if (!form.quantity || Number(form.quantity) <= 0) e.quantity = 'Enter valid quantity'
    if (!form.pickupDate) e.pickupDate = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  // Rough distance estimate (not real)
  const estimatedDistance = form.pickupLocation && form.destination ? Math.floor(Math.random() * 800 + 200) : null
  const estimatedCost = estimatedDistance ? estimatedDistance * vehicle.pricePerKm : null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const booking = transportService.create({
      farmerId: user?.id,
      vehicleId: vehicle.id,
      vehicleNumber: vehicle.vehicleNumber,
      driverName: vehicle.driverName,
      providerId: vehicle.providerId,
      ...form,
      quantity: Number(form.quantity),
      distance: estimatedDistance || 500,
      totalCost: estimatedCost || vehicle.pricePerKm * 500,
    })
    notificationService.add({ type: 'transport', message: `Your transport request (${vehicle.vehicleNumber}) has been submitted.` })
    onBook(booking)
  }

  const f = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })) }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-3 bg-green-50 rounded-lg border border-green-200 text-sm">
        <p className="font-semibold text-green-800">{vehicle.vehicleNumber} – {vehicle.vehicleType}</p>
        <p className="text-green-700 text-xs">{vehicle.driverName} • Capacity: {vehicle.capacity} {vehicle.unit} • ₹{vehicle.pricePerKm}/km</p>
      </div>

      <div>
        <label className="label">Pickup Location *</label>
        <input type="text" placeholder="City, State" value={form.pickupLocation} onChange={e => f('pickupLocation', e.target.value)} className={`input-field ${errors.pickupLocation ? 'border-red-400' : ''}`} />
        {errors.pickupLocation && <p className="text-xs text-red-600 mt-1">{errors.pickupLocation}</p>}
      </div>

      <div>
        <label className="label">Destination *</label>
        <input type="text" placeholder="Market / City" value={form.destination} onChange={e => f('destination', e.target.value)} className={`input-field ${errors.destination ? 'border-red-400' : ''}`} />
        {errors.destination && <p className="text-xs text-red-600 mt-1">{errors.destination}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Crop Type *</label>
          <select value={form.cropType} onChange={e => f('cropType', e.target.value)} className={`input-field ${errors.cropType ? 'border-red-400' : ''}`}>
            <option value="">Select crop</option>
            {CROP_TYPES.map(c => <option key={c}>{c}</option>)}
          </select>
          {errors.cropType && <p className="text-xs text-red-600 mt-1">{errors.cropType}</p>}
        </div>
        <div>
          <label className="label">Quantity (quintals) *</label>
          <input type="number" placeholder="50" value={form.quantity} onChange={e => f('quantity', e.target.value)} className={`input-field ${errors.quantity ? 'border-red-400' : ''}`} />
          {errors.quantity && <p className="text-xs text-red-600 mt-1">{errors.quantity}</p>}
        </div>
      </div>

      <div>
        <label className="label">Preferred Pickup Date *</label>
        <input type="date" value={form.pickupDate} onChange={e => f('pickupDate', e.target.value)} className={`input-field ${errors.pickupDate ? 'border-red-400' : ''}`} />
        {errors.pickupDate && <p className="text-xs text-red-600 mt-1">{errors.pickupDate}</p>}
      </div>

      {estimatedCost && (
        <div className="p-3 bg-gray-50 rounded-lg text-sm space-y-1">
          <div className="flex justify-between"><span className="text-gray-500">Estimated Distance</span><span className="font-medium">~{estimatedDistance} km</span></div>
          <div className="flex justify-between font-semibold"><span>Estimated Cost</span><span className="text-green-700">₹{estimatedCost.toLocaleString()}</span></div>
          <p className="text-xs text-gray-400">Final cost determined by actual distance</p>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost flex-1 justify-center">Cancel</button>
        <button type="submit" className="btn-primary flex-1 justify-center"><Truck size={15} /> Book Vehicle</button>
      </div>
    </form>
  )
}

function VehicleCard({ vehicle, onBook }) {
  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="relative rounded-lg overflow-hidden h-36 mb-4">
        <img src={vehicle.imageUrl} alt={vehicle.vehicleType} className="w-full h-full object-cover" />
        <div className="absolute top-2 right-2">
          <span className={vehicle.isAvailable ? 'badge-green' : 'badge-red'}>
            {vehicle.isAvailable ? 'Available' : 'Busy'}
          </span>
        </div>
      </div>

      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-semibold text-gray-900">{vehicle.vehicleType}</h3>
          <p className="text-xs font-mono text-gray-500">{vehicle.vehicleNumber}</p>
        </div>
        <span className="badge-blue">{vehicle.capacity} {vehicle.unit}</span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs mb-3">
        <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">Rate</p><p className="font-semibold text-green-700">₹{vehicle.pricePerKm}/km</p></div>
        <div className="bg-gray-50 rounded-lg p-2 flex flex-col gap-0.5">
          <p className="text-gray-400">Driver</p>
          <p className="font-medium truncate">{vehicle.driverName}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
        <MapPin size={12} /> {vehicle.location}
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {vehicle.amenities?.map(a => <span key={a} className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full">{a}</span>)}
      </div>

      <button onClick={() => onBook(vehicle)} disabled={!vehicle.isAvailable}
        className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed text-sm">
        <Truck size={15} /> Book Vehicle
      </button>
    </div>
  )
}

export default function TransportBooking() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterAvail, setFilterAvail] = useState('all')
  const [bookingVehicle, setBookingVehicle] = useState(null)
  const [bookingSuccess, setBookingSuccess] = useState(null)

  const vehicleTypes = ['all', ...new Set(mockVehicles.map(v => v.vehicleType))]

  const filtered = mockVehicles.filter(v => {
    const matchSearch = !search || v.vehicleType.toLowerCase().includes(search.toLowerCase()) || v.location.toLowerCase().includes(search.toLowerCase()) || v.vehicleNumber.toLowerCase().includes(search.toLowerCase())
    const matchType = filterType === 'all' || v.vehicleType === filterType
    const matchAvail = filterAvail === 'all' || (filterAvail === 'available' ? v.isAvailable : !v.isAvailable)
    return matchSearch && matchType && matchAvail
  })

  const handleBook = (booking) => {
    setBookingVehicle(null)
    setBookingSuccess(booking)
  }

  const Layout = user ? DashboardLayout : PublicLayout

  return (
    <Layout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Transportation Booking</h1>
          <p className="text-sm text-gray-500 mt-0.5">Find verified transport vehicles for your produce.</p>
        </div>

        {!user && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2 text-sm">
            <AlertCircle size={16} className="text-amber-600" />
            <span className="text-amber-800"><Link to="/login" className="font-medium hover:underline">Sign in</Link> to book transportation.</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by type, location, vehicle number…" value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <select value={filterType} onChange={e => setFilterType(e.target.value)} className="input-field sm:w-44">
            {vehicleTypes.map(t => <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>)}
          </select>
          <select value={filterAvail} onChange={e => setFilterAvail(e.target.value)} className="input-field sm:w-40">
            <option value="all">All Vehicles</option>
            <option value="available">Available</option>
            <option value="busy">Busy</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Truck} title="No vehicles found" description="Try adjusting your search or filters." />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(v => <VehicleCard key={v.id} vehicle={v} onBook={user ? setBookingVehicle : () => navigate('/login')} />)}
          </div>
        )}

        {/* Booking Modal */}
        <Modal isOpen={!!bookingVehicle} onClose={() => setBookingVehicle(null)} title="Book Transport Vehicle">
          {bookingVehicle && <BookingForm vehicle={bookingVehicle} onBook={handleBook} onCancel={() => setBookingVehicle(null)} />}
        </Modal>

        {/* Success Modal */}
        <Modal isOpen={!!bookingSuccess} onClose={() => setBookingSuccess(null)} title="Transport Booked!">
          {bookingSuccess && (
            <div className="text-center space-y-4">
              <div className="inline-flex p-4 bg-green-100 rounded-full"><CheckCircle size={32} className="text-green-700" /></div>
              <div>
                <p className="font-semibold text-gray-900">Transport request submitted successfully!</p>
                <p className="text-sm text-gray-500">Reference: <span className="font-mono font-semibold text-green-700">{bookingSuccess.bookingRef}</span></p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-sm space-y-2 text-left">
                <div className="flex justify-between"><span className="text-gray-500">Vehicle</span><span className="font-medium">{bookingSuccess.vehicleNumber}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Driver</span><span className="font-medium">{bookingSuccess.driverName}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Route</span><span className="font-medium text-right">{bookingSuccess.pickupLocation} → {bookingSuccess.destination}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Pickup Date</span><span className="font-medium">{bookingSuccess.pickupDate}</span></div>
                <div className="flex justify-between pt-1 border-t"><span className="font-semibold">Est. Cost</span><span className="font-bold text-green-700">₹{bookingSuccess.totalCost?.toLocaleString()}</span></div>
              </div>
              <div className="flex items-center gap-2 justify-center text-xs text-amber-700 bg-amber-50 rounded-lg p-2">
                <Clock size={14} /> Status: Requested – Awaiting driver confirmation
              </div>
              <button onClick={() => setBookingSuccess(null)} className="btn-primary w-full justify-center">Done</button>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  )
}
