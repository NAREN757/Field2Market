import React, { useState, useEffect } from 'react'
import { Warehouse, Package, Check, X, Eye, Plus, Edit2 } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import Modal from '../components/Modal'
import StatCard from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { mockWarehouses } from '../data/mockData'
import { storageService } from '../services/dataService'
import { showToast } from '../components/Toast'
import { EmptyState } from '../components/LoadingSpinner'

function statusColor(s) {
  return { pending: 'badge-yellow', confirmed: 'badge-green', active: 'badge-blue', rejected: 'badge-red', completed: 'badge-gray' }[s] || 'badge-gray'
}

function WarehouseForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || {
    name: '', location: '', address: '', totalCapacity: '', availableCapacity: '',
    pricePerDay: '', storageType: 'Cold Storage', contactPhone: '', contactEmail: ''
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.location.trim()) e.location = 'Required'
    if (!form.totalCapacity || Number(form.totalCapacity) <= 0) e.totalCapacity = 'Enter valid capacity'
    if (form.availableCapacity === '' || Number(form.availableCapacity) < 0) e.availableCapacity = 'Enter valid capacity'
    if (!form.pricePerDay || Number(form.pricePerDay) <= 0) e.pricePerDay = 'Enter valid rate'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSave({
      ...form,
      totalCapacity: Number(form.totalCapacity),
      availableCapacity: Number(form.availableCapacity),
      pricePerDay: Number(form.pricePerDay),
    })
  }

  const f = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })) }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Warehouse Name *</label>
          <input type="text" value={form.name} onChange={e => f('name', e.target.value)} className={`input-field ${errors.name ? 'border-red-400' : ''}`} placeholder="GreenStore B" />
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="label">Storage Type</label>
          <select value={form.storageType} onChange={e => f('storageType', e.target.value)} className="input-field">
            <option>Cold Storage</option>
            <option>Dry Storage</option>
            <option>Multi-Commodity</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label">Location (City, State) *</label>
        <input type="text" value={form.location} onChange={e => f('location', e.target.value)} className={`input-field ${errors.location ? 'border-red-400' : ''}`} placeholder="Nashik, Maharashtra" />
        {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location}</p>}
      </div>
      <div>
        <label className="label">Full Address</label>
        <input type="text" value={form.address} onChange={e => f('address', e.target.value)} className="input-field" placeholder="Plot 12, MIDC" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="label">Total Capacity (qt) *</label>
          <input type="number" value={form.totalCapacity} onChange={e => f('totalCapacity', e.target.value)} className={`input-field ${errors.totalCapacity ? 'border-red-400' : ''}`} />
          {errors.totalCapacity && <p className="text-xs text-red-600 mt-1">{errors.totalCapacity}</p>}
        </div>
        <div>
          <label className="label">Available (qt) *</label>
          <input type="number" value={form.availableCapacity} onChange={e => f('availableCapacity', e.target.value)} className={`input-field ${errors.availableCapacity ? 'border-red-400' : ''}`} />
          {errors.availableCapacity && <p className="text-xs text-red-600 mt-1">{errors.availableCapacity}</p>}
        </div>
        <div>
          <label className="label">Rate (₹/qt/day) *</label>
          <input type="number" value={form.pricePerDay} onChange={e => f('pricePerDay', e.target.value)} className={`input-field ${errors.pricePerDay ? 'border-red-400' : ''}`} />
          {errors.pricePerDay && <p className="text-xs text-red-600 mt-1">{errors.pricePerDay}</p>}
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost flex-1 justify-center">Cancel</button>
        <button type="submit" className="btn-primary flex-1 justify-center">{initial?.id ? 'Update Warehouse' : 'Add Warehouse'}</button>
      </div>
    </form>
  )
}

export default function WarehouseDashboard({ defaultTab = 'overview' }) {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState(defaultTab)
  const [warehouses, setWarehouses] = useState(() => {
    const saved = localStorage.getItem('agri_owner_warehouses')
    if (saved) return JSON.parse(saved)
    const defaults = mockWarehouses.filter(w => w.ownerId === 3)
    localStorage.setItem('agri_owner_warehouses', JSON.stringify(defaults))
    return defaults
  })
  const [bookings, setBookings] = useState([])
  const [viewBooking, setViewBooking] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editWarehouse, setEditWarehouse] = useState(null)

  useEffect(() => { setActiveTab(defaultTab) }, [defaultTab])

  const loadBookings = () => {
    const allBookings = storageService.getAll()
    setBookings(allBookings.filter(b => warehouses.some(w => w.id === b.warehouseId)))
  }

  useEffect(() => { loadBookings() }, [warehouses])

  const pendingCount = bookings.filter(b => b.status === 'pending').length

  const handleBookingAction = (booking, action) => {
    storageService.update(booking.id, { status: action === 'accept' ? 'confirmed' : 'rejected' })
    showToast(action === 'accept' ? 'Booking accepted!' : 'Booking rejected.', action === 'accept' ? 'success' : 'info')
    loadBookings()
    setViewBooking(null)
  }

  const handleSaveWarehouse = (data) => {
    let updated
    if (editWarehouse) {
      updated = warehouses.map(w => w.id === editWarehouse.id ? { ...w, ...data } : w)
      showToast('Warehouse updated!')
    } else {
      const newW = {
        ...data,
        id: Date.now(),
        ownerId: user?.id || 3,
        rating: 4.5,
        reviewCount: 0,
        amenities: ['Fire Safety', 'CCTV', '24/7 Security'],
        imageUrl: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=400&q=80',
      }
      updated = [...warehouses, newW]
      showToast('Warehouse added!')
    }
    setWarehouses(updated)
    localStorage.setItem('agri_owner_warehouses', JSON.stringify(updated))
    setModalOpen(false)
    setEditWarehouse(null)
  }

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Warehouse Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome, {user?.name}!</p>
          </div>
          <button onClick={() => { setEditWarehouse(null); setModalOpen(true) }} className="btn-primary self-start sm:self-auto">
            <Plus size={16} /> Add Warehouse
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="My Warehouses" value={warehouses.length} icon={Warehouse} iconBg="bg-purple-600" />
          <StatCard title="Total Bookings" value={bookings.length} icon={Package} iconBg="bg-blue-600" />
          <StatCard title="Pending Review" value={pendingCount} icon={Package} iconBg="bg-amber-500" />
          <StatCard title="Total Revenue" value={`₹${(bookings.reduce((s, b) => s + (b.totalCost || 0), 0) / 1000).toFixed(0)}k`} icon={Warehouse} iconBg="bg-green-700" />
        </div>

        <div className="flex border-b border-gray-200 mb-6 gap-1">
          {[['overview', 'My Warehouses'], ['bookings', 'Booking Requests']].map(([k, l]) => (
            <button key={k} onClick={() => setActiveTab(k)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === k ? 'border-green-700 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              {l} {k === 'bookings' && pendingCount > 0 && <span className="ml-1.5 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">{pendingCount}</span>}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="grid sm:grid-cols-2 gap-5">
            {warehouses.map(w => {
              const occ = w.totalCapacity > 0 ? Math.round(((w.totalCapacity - w.availableCapacity) / w.totalCapacity) * 100) : 0
              return (
                <div key={w.id} className="card">
                  <div className="rounded-lg overflow-hidden h-32 mb-4">
                    <img src={w.imageUrl} alt={w.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{w.name}</h3>
                  <p className="text-xs text-gray-500 mb-3">{w.address || w.location}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                    <div className="bg-gray-50 rounded p-2"><p className="text-gray-400">Total</p><p className="font-semibold">{w.totalCapacity.toLocaleString()} qt</p></div>
                    <div className="bg-gray-50 rounded p-2"><p className="text-gray-400">Available</p><p className="font-semibold text-green-700">{w.availableCapacity.toLocaleString()} qt</p></div>
                    <div className="bg-gray-50 rounded p-2"><p className="text-gray-400">Rate</p><p className="font-semibold">₹{w.pricePerDay}/qt/day</p></div>
                    <div className="bg-gray-50 rounded p-2"><p className="text-gray-400">Type</p><p className="font-semibold">{w.storageType}</p></div>
                  </div>
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Occupancy</span><span>{occ}%</span></div>
                    <div className="h-1.5 bg-gray-100 rounded-full"><div className={`h-full rounded-full ${occ > 80 ? 'bg-red-400' : 'bg-green-500'}`} style={{ width: `${occ}%` }} /></div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setEditWarehouse(w); setModalOpen(true) }} className="btn-ghost text-xs flex-1 justify-center border border-gray-200"><Edit2 size={13} /> Edit</button>
                    <button onClick={() => setActiveTab('bookings')} className="btn-primary text-xs flex-1 justify-center"><Package size={13} /> Bookings</button>
                  </div>
                </div>
              )
            })}
            <div onClick={() => { setEditWarehouse(null); setModalOpen(true) }} className="card border-dashed border-2 border-gray-200 flex flex-col items-center justify-center gap-2 min-h-48 cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all">
              <div className="p-3 bg-gray-100 rounded-full"><Plus size={24} className="text-gray-400" /></div>
              <p className="text-sm font-medium text-gray-500">Add New Warehouse</p>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div>
            {bookings.length === 0 ? (
              <div className="card"><EmptyState icon={Package} title="No bookings yet" description="Booking requests from farmers will appear here." /></div>
            ) : (
              <div className="card overflow-hidden p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b"><tr>{['Ref', 'Warehouse', 'Farmer', 'Crop', 'Qty', 'Duration', 'Value', 'Status', 'Actions'].map(h => <th key={h} className="table-header">{h}</th>)}</tr></thead>
                    <tbody>
                      {bookings.map(b => (
                        <tr key={b.id} className="table-row">
                          <td className="table-cell font-mono text-xs">{b.bookingRef}</td>
                          <td className="table-cell text-xs">{b.warehouseName?.split(' ').slice(0, 2).join(' ')}</td>
                          <td className="table-cell text-xs text-gray-500">ID: {b.farmerId}</td>
                          <td className="table-cell">{b.cropType}</td>
                          <td className="table-cell">{b.quantity} qt</td>
                          <td className="table-cell">{b.duration}d</td>
                          <td className="table-cell font-medium text-green-700">₹{b.totalCost?.toLocaleString()}</td>
                          <td className="table-cell"><span className={statusColor(b.status)}>{b.status}</span></td>
                          <td className="table-cell">
                            <div className="flex gap-1">
                              <button onClick={() => setViewBooking(b)} className="p-1.5 hover:bg-gray-100 rounded-lg" title="View"><Eye size={14} /></button>
                              {b.status === 'pending' && (
                                <>
                                  <button onClick={() => handleBookingAction(b, 'accept')} className="p-1.5 hover:bg-green-50 text-green-700 rounded-lg" title="Accept"><Check size={14} /></button>
                                  <button onClick={() => handleBookingAction(b, 'reject')} className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg" title="Reject"><X size={14} /></button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        <Modal isOpen={!!viewBooking} onClose={() => setViewBooking(null)} title="Booking Details">
          {viewBooking && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[['Ref', viewBooking.bookingRef], ['Warehouse', viewBooking.warehouseName], ['Crop', viewBooking.cropType], ['Quantity', `${viewBooking.quantity} qt`], ['Duration', `${viewBooking.duration} days`], ['Arrival', viewBooking.arrivalDate], ['Total', `₹${viewBooking.totalCost?.toLocaleString()}`], ['Status', viewBooking.status]].map(([k, v]) => (
                  <div key={k}><p className="text-xs text-gray-400">{k}</p><p className="font-medium">{v}</p></div>
                ))}
              </div>
              {viewBooking.status === 'pending' && (
                <div className="flex gap-3 pt-2">
                  <button onClick={() => handleBookingAction(viewBooking, 'accept')} className="btn-primary flex-1 justify-center"><Check size={15} /> Accept</button>
                  <button onClick={() => handleBookingAction(viewBooking, 'reject')} className="btn-danger flex-1 justify-center"><X size={15} /> Reject</button>
                </div>
              )}
            </div>
          )}
        </Modal>

        <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditWarehouse(null) }} title={editWarehouse ? 'Edit Warehouse' : 'Add New Warehouse'} size="lg">
          <WarehouseForm initial={editWarehouse} onSave={handleSaveWarehouse} onCancel={() => { setModalOpen(false); setEditWarehouse(null) }} />
        </Modal>
      </div>
    </DashboardLayout>
  )
}
