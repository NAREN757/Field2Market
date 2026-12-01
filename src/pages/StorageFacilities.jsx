import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, MapPin, Star, Thermometer, Package, Phone, Mail, Calendar, AlertCircle } from 'lucide-react'
import PublicLayout from '../layouts/PublicLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import Modal from '../components/Modal'
import { useAuth } from '../context/AuthContext'
import { mockWarehouses, CROP_TYPES } from '../data/mockData'
import { storageService, notificationService } from '../services/dataService'
import { showToast } from '../components/Toast'
import { EmptyState } from '../components/LoadingSpinner'

function BookingForm({ warehouse, onBook, onCancel }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ cropType: '', quantity: '', duration: '', arrivalDate: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.cropType) e.cropType = 'Required'
    if (!form.quantity || Number(form.quantity) <= 0) e.quantity = 'Enter valid quantity'
    if (!form.duration || Number(form.duration) <= 0) e.duration = 'Enter valid duration'
    if (!form.arrivalDate) e.arrivalDate = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const totalCost = form.quantity && form.duration ? (Number(form.quantity) * warehouse.pricePerDay * Number(form.duration)).toLocaleString() : null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const booking = storageService.create({
      farmerId: user?.id,
      warehouseId: warehouse.id,
      warehouseName: warehouse.name,
      ...form,
      quantity: Number(form.quantity),
      duration: Number(form.duration),
      totalCost: Number(form.quantity) * warehouse.pricePerDay * Number(form.duration),
    })
    notificationService.add({ type: 'booking', message: `Your storage booking at ${warehouse.name} is pending confirmation.` })
    onBook(booking)
  }

  const f = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })) }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-3 bg-green-50 rounded-lg border border-green-200 text-sm">
        <p className="font-semibold text-green-800">{warehouse.name}</p>
        <p className="text-green-700 text-xs">{warehouse.address}</p>
        <p className="text-green-700 text-xs mt-1">₹{warehouse.pricePerDay}/quintal/day • {warehouse.storageType}</p>
      </div>

      <div>
        <label className="label">Crop Type *</label>
        <select value={form.cropType} onChange={e => f('cropType', e.target.value)} className={`input-field ${errors.cropType ? 'border-red-400' : ''}`}>
          <option value="">Select crop</option>
          {CROP_TYPES.map(c => <option key={c}>{c}</option>)}
        </select>
        {errors.cropType && <p className="text-xs text-red-600 mt-1">{errors.cropType}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Quantity (quintals) *</label>
          <input type="number" placeholder="100" value={form.quantity} onChange={e => f('quantity', e.target.value)} className={`input-field ${errors.quantity ? 'border-red-400' : ''}`} />
          {errors.quantity && <p className="text-xs text-red-600 mt-1">{errors.quantity}</p>}
        </div>
        <div>
          <label className="label">Storage Duration (days) *</label>
          <input type="number" placeholder="30" value={form.duration} onChange={e => f('duration', e.target.value)} className={`input-field ${errors.duration ? 'border-red-400' : ''}`} />
          {errors.duration && <p className="text-xs text-red-600 mt-1">{errors.duration}</p>}
        </div>
      </div>

      <div>
        <label className="label">Expected Arrival Date *</label>
        <input type="date" value={form.arrivalDate} onChange={e => f('arrivalDate', e.target.value)} className={`input-field ${errors.arrivalDate ? 'border-red-400' : ''}`} />
        {errors.arrivalDate && <p className="text-xs text-red-600 mt-1">{errors.arrivalDate}</p>}
      </div>

      {totalCost && (
        <div className="p-3 bg-gray-50 rounded-lg text-sm">
          <div className="flex justify-between font-semibold">
            <span>Estimated Total Cost</span>
            <span className="text-green-700">₹{totalCost}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">{form.quantity} qt × ₹{warehouse.pricePerDay}/qt/day × {form.duration} days</p>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost flex-1 justify-center">Cancel</button>
        <button type="submit" className="btn-primary flex-1 justify-center"><Calendar size={15} /> Book Storage</button>
      </div>
    </form>
  )
}

function WarehouseCard({ warehouse, onBook }) {
  const [expanded, setExpanded] = useState(false)
  const occupancy = Math.round(((warehouse.totalCapacity - warehouse.availableCapacity) / warehouse.totalCapacity) * 100)

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="relative rounded-lg overflow-hidden h-40 mb-4">
        <img src={warehouse.imageUrl} alt={warehouse.name} className="w-full h-full object-cover" />
        <div className="absolute top-2 right-2">
          <span className={warehouse.availableCapacity > 0 ? 'badge-green' : 'badge-red'}>
            {warehouse.availableCapacity > 0 ? 'Available' : 'Full'}
          </span>
        </div>
      </div>

      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-semibold text-gray-900">{warehouse.name}</h3>
          <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
            <MapPin size={12} /> {warehouse.location}
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-medium text-amber-600">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          {warehouse.rating} ({warehouse.reviewCount})
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className="badge-blue">{warehouse.storageType}</span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs mb-3">
        <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">Total Capacity</p><p className="font-semibold">{warehouse.totalCapacity.toLocaleString()} qt</p></div>
        <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">Available</p><p className="font-semibold text-green-700">{warehouse.availableCapacity.toLocaleString()} qt</p></div>
        <div className="bg-gray-50 rounded-lg p-2 col-span-2"><p className="text-gray-400">Price</p><p className="font-semibold text-green-700">₹{warehouse.pricePerDay}/quintal/day</p></div>
      </div>

      {/* Occupancy bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Occupancy</span><span>{occupancy}%</span></div>
        <div className="h-1.5 bg-gray-100 rounded-full"><div className={`h-full rounded-full ${occupancy > 80 ? 'bg-red-400' : occupancy > 50 ? 'bg-amber-400' : 'bg-green-500'}`} style={{ width: `${occupancy}%` }} /></div>
      </div>

      {expanded && (
        <div className="mb-3 space-y-2 text-xs text-gray-600 border-t pt-3">
          <div className="flex flex-wrap gap-1">{warehouse.amenities.map(a => <span key={a} className="bg-green-50 text-green-700 px-2 py-0.5 rounded-full">{a}</span>)}</div>
          <div className="flex items-center gap-2"><Phone size={12} className="text-gray-400" />{warehouse.contactPhone}</div>
          <div className="flex items-center gap-2"><Mail size={12} className="text-gray-400" />{warehouse.contactEmail}</div>
          <p className="text-gray-500">{warehouse.address}</p>
        </div>
      )}

      <div className="flex gap-2">
        <button onClick={() => setExpanded(!expanded)} className="btn-ghost text-xs flex-1 justify-center border border-gray-200">
          {expanded ? 'Less' : 'Details'}
        </button>
        <button onClick={() => onBook(warehouse)} disabled={warehouse.availableCapacity === 0}
          className="btn-primary text-xs flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed">
          Book Storage
        </button>
      </div>
    </div>
  )
}

export default function StorageFacilities() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [bookingWarehouse, setBookingWarehouse] = useState(null)
  const [bookingSuccess, setBookingSuccess] = useState(null)

  const storageTypes = ['all', ...new Set(mockWarehouses.map(w => w.storageType))]

  const filtered = mockWarehouses.filter(w => {
    const matchSearch = !search || w.name.toLowerCase().includes(search.toLowerCase()) || w.location.toLowerCase().includes(search.toLowerCase())
    const matchType = filterType === 'all' || w.storageType === filterType
    return matchSearch && matchType
  })

  const handleBook = (booking) => {
    setBookingWarehouse(null)
    setBookingSuccess(booking)
  }

  const Layout = user ? DashboardLayout : PublicLayout

  return (
    <Layout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Storage Facilities</h1>
          <p className="text-sm text-gray-500 mt-0.5">Find nearby warehouses and cold storage for your crops.</p>
        </div>

        {!user && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2 text-sm">
            <AlertCircle size={16} className="text-amber-600" />
            <span className="text-amber-800"><Link to="/login" className="font-medium hover:underline">Sign in</Link> to book storage.</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search by name or location…" value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <select value={filterType} onChange={e => setFilterType(e.target.value)} className="input-field sm:w-48">
            {storageTypes.map(t => <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Package} title="No facilities found" description="Try adjusting your search or filters." />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(w => <WarehouseCard key={w.id} warehouse={w} onBook={user ? setBookingWarehouse : () => navigate('/login')} />)}
          </div>
        )}

        {/* Booking Modal */}
        <Modal isOpen={!!bookingWarehouse} onClose={() => setBookingWarehouse(null)} title="Book Storage" size="md">
          {bookingWarehouse && (
            <BookingForm warehouse={bookingWarehouse} onBook={handleBook} onCancel={() => setBookingWarehouse(null)} />
          )}
        </Modal>

        {/* Success Modal */}
        <Modal isOpen={!!bookingSuccess} onClose={() => setBookingSuccess(null)} title="Booking Confirmed!">
          {bookingSuccess && (
            <div className="text-center space-y-4">
              <div className="inline-flex p-4 bg-green-100 rounded-full">
                <Calendar size={32} className="text-green-700" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-lg">{bookingSuccess.warehouseName}</p>
                <p className="text-sm text-gray-500">Booking Reference: <span className="font-mono font-semibold text-green-700">{bookingSuccess.bookingRef}</span></p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-sm space-y-1.5 text-left">
                <div className="flex justify-between"><span className="text-gray-500">Crop</span><span className="font-medium">{bookingSuccess.cropType}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Quantity</span><span className="font-medium">{bookingSuccess.quantity} quintals</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Duration</span><span className="font-medium">{bookingSuccess.duration} days</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Arrival Date</span><span className="font-medium">{bookingSuccess.arrivalDate}</span></div>
                <div className="flex justify-between pt-1 border-t"><span className="font-semibold">Total Cost</span><span className="font-bold text-green-700">₹{bookingSuccess.totalCost?.toLocaleString()}</span></div>
              </div>
              <p className="text-xs text-gray-500">Status: <span className="badge-yellow inline-flex">Pending Confirmation</span></p>
              <button onClick={() => setBookingSuccess(null)} className="btn-primary w-full justify-center">Done</button>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  )
}
