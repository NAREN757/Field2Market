import React, { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search, Filter, Wheat, Eye } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import Modal, { ConfirmDialog } from '../components/Modal'
import { useAuth } from '../context/AuthContext'
import { cropService } from '../services/dataService'
import { showToast } from '../components/Toast'
import { CROP_TYPES } from '../data/mockData'
import { EmptyState } from '../components/LoadingSpinner'

const STATUS_OPTIONS = ['available', 'upcoming', 'sold']

function CropForm({ initial, onSave, onCancel, userId }) {
  const [form, setForm] = useState(initial || {
    name: '', variety: '', quantity: '', unit: 'quintals', expectedPrice: '',
    harvestDate: '', availableFrom: '', location: '', description: '', status: 'available'
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name) e.name = 'Required'
    if (!form.quantity || isNaN(form.quantity) || Number(form.quantity) <= 0) e.quantity = 'Enter valid quantity'
    if (!form.expectedPrice || isNaN(form.expectedPrice) || Number(form.expectedPrice) <= 0) e.expectedPrice = 'Enter valid price'
    if (!form.harvestDate) e.harvestDate = 'Required'
    if (!form.location.trim()) e.location = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSave({ ...form, quantity: Number(form.quantity), expectedPrice: Number(form.expectedPrice), farmerId: userId })
  }

  const f = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })) }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Crop Name *</label>
          <select value={form.name} onChange={e => f('name', e.target.value)} className={`input-field ${errors.name ? 'border-red-400' : ''}`}>
            <option value="">Select crop</option>
            {CROP_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="label">Variety</label>
          <input type="text" placeholder="e.g. HD-2967" value={form.variety} onChange={e => f('variety', e.target.value)} className="input-field" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Quantity *</label>
          <div className="flex gap-2">
            <input type="number" placeholder="500" value={form.quantity} onChange={e => f('quantity', e.target.value)} className={`input-field ${errors.quantity ? 'border-red-400' : ''}`} />
            <select value={form.unit} onChange={e => f('unit', e.target.value)} className="input-field w-32">
              <option>quintals</option>
              <option>tonnes</option>
              <option>kg</option>
            </select>
          </div>
          {errors.quantity && <p className="text-xs text-red-600 mt-1">{errors.quantity}</p>}
        </div>
        <div>
          <label className="label">Expected Price (₹/quintal) *</label>
          <input type="number" placeholder="2250" value={form.expectedPrice} onChange={e => f('expectedPrice', e.target.value)} className={`input-field ${errors.expectedPrice ? 'border-red-400' : ''}`} />
          {errors.expectedPrice && <p className="text-xs text-red-600 mt-1">{errors.expectedPrice}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Harvest Date *</label>
          <input type="date" value={form.harvestDate} onChange={e => f('harvestDate', e.target.value)} className={`input-field ${errors.harvestDate ? 'border-red-400' : ''}`} />
          {errors.harvestDate && <p className="text-xs text-red-600 mt-1">{errors.harvestDate}</p>}
        </div>
        <div>
          <label className="label">Available From</label>
          <input type="date" value={form.availableFrom} onChange={e => f('availableFrom', e.target.value)} className="input-field" />
        </div>
      </div>

      <div>
        <label className="label">Location *</label>
        <input type="text" placeholder="City, State" value={form.location} onChange={e => f('location', e.target.value)} className={`input-field ${errors.location ? 'border-red-400' : ''}`} />
        {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location}</p>}
      </div>

      <div>
        <label className="label">Status</label>
        <select value={form.status} onChange={e => f('status', e.target.value)} className="input-field">
          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      <div>
        <label className="label">Description</label>
        <textarea placeholder="Quality details, packaging info, etc." value={form.description} onChange={e => f('description', e.target.value)} rows={3} className="input-field resize-none" />
      </div>

      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel} className="btn-ghost">Cancel</button>
        <button type="submit" className="btn-primary">{initial?.id ? 'Update Crop' : 'Add Crop'}</button>
      </div>
    </form>
  )
}

export default function CropManagement() {
  const { user } = useAuth()
  const [crops, setCrops] = useState([])
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editCrop, setEditCrop] = useState(null)
  const [deleteCrop, setDeleteCrop] = useState(null)
  const [viewCrop, setViewCrop] = useState(null)

  const load = () => { if (user) setCrops(cropService.getByFarmer(user.id)) }
  useEffect(() => { load() }, [user])

  const filtered = crops.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.variety?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || c.status === filterStatus
    return matchSearch && matchStatus
  })

  const handleSave = (data) => {
    if (editCrop) {
      cropService.update(editCrop.id, data)
      showToast('Crop updated successfully!')
    } else {
      cropService.create(data)
      showToast('Crop added successfully!')
    }
    load()
    setModalOpen(false)
    setEditCrop(null)
  }

  const handleDelete = () => {
    cropService.delete(deleteCrop.id)
    showToast('Crop deleted.', 'info')
    load()
  }

  const openEdit = (crop) => { setEditCrop(crop); setModalOpen(true) }
  const openAdd = () => { setEditCrop(null); setModalOpen(true) }

  const statusColor = (s) => ({ available: 'badge-green', upcoming: 'badge-yellow', sold: 'badge-gray' })[s] || 'badge-gray'

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Crops</h1>
            <p className="text-sm text-gray-500 mt-0.5">{crops.length} crop{crops.length !== 1 ? 's' : ''} listed</p>
          </div>
          <button onClick={openAdd} className="btn-primary"><Plus size={16} /> Add Crop</button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search crops…" value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="input-field sm:w-44">
            <option value="all">All Status</option>
            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="card">
            <EmptyState icon={Wheat} title="No crops found" description={search || filterStatus !== 'all' ? 'Try adjusting your filters.' : 'Start by adding your first crop listing.'} action={
              <button onClick={openAdd} className="btn-primary text-sm"><Plus size={14} /> Add Crop</button>
            } />
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(crop => (
              <div key={crop.id} className="card hover:shadow-md transition-shadow flex flex-col">
                {crop.imageUrl && (
                  <div className="rounded-lg overflow-hidden mb-4 h-36">
                    <img src={crop.imageUrl} alt={crop.name} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{crop.name}</h3>
                    {crop.variety && <p className="text-xs text-gray-500">{crop.variety}</p>}
                  </div>
                  <span className={statusColor(crop.status)}>{crop.status}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3 flex-1">
                  <div><span className="text-gray-400">Quantity:</span> <span className="font-medium">{crop.quantity} {crop.unit}</span></div>
                  <div><span className="text-gray-400">Price:</span> <span className="font-medium">₹{crop.expectedPrice}/qt</span></div>
                  <div><span className="text-gray-400">Harvest:</span> <span className="font-medium">{crop.harvestDate}</span></div>
                  <div><span className="text-gray-400">Location:</span> <span className="font-medium truncate">{crop.location?.split(',')[0]}</span></div>
                </div>

                {crop.description && <p className="text-xs text-gray-500 mb-3 line-clamp-2">{crop.description}</p>}

                <div className="flex gap-2 mt-auto">
                  <button onClick={() => setViewCrop(crop)} className="btn-ghost text-xs flex-1 justify-center border border-gray-200"><Eye size={13} /> View</button>
                  <button onClick={() => openEdit(crop)} className="btn-ghost text-xs flex-1 justify-center border border-gray-200"><Edit2 size={13} /> Edit</button>
                  <button onClick={() => setDeleteCrop(crop)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Modal */}
        <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditCrop(null) }}
          title={editCrop ? 'Edit Crop' : 'Add New Crop'} size="lg">
          <CropForm initial={editCrop} onSave={handleSave} onCancel={() => { setModalOpen(false); setEditCrop(null) }} userId={user?.id} />
        </Modal>

        {/* View Modal */}
        <Modal isOpen={!!viewCrop} onClose={() => setViewCrop(null)} title="Crop Details">
          {viewCrop && (
            <div className="space-y-3">
              {viewCrop.imageUrl && <img src={viewCrop.imageUrl} alt={viewCrop.name} className="w-full h-40 object-cover rounded-lg" />}
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[['Name', viewCrop.name], ['Variety', viewCrop.variety || '—'], ['Quantity', `${viewCrop.quantity} ${viewCrop.unit}`], ['Expected Price', `₹${viewCrop.expectedPrice}/qt`], ['Harvest Date', viewCrop.harvestDate], ['Available From', viewCrop.availableFrom || '—'], ['Location', viewCrop.location], ['Status', viewCrop.status]].map(([k, v]) => (
                  <div key={k}><p className="text-gray-400 text-xs">{k}</p><p className="font-medium text-gray-900">{v}</p></div>
                ))}
              </div>
              {viewCrop.description && <div><p className="text-gray-400 text-xs mb-1">Description</p><p className="text-sm text-gray-700">{viewCrop.description}</p></div>}
              <div className="flex gap-2 pt-2">
                <button onClick={() => { setViewCrop(null); openEdit(viewCrop) }} className="btn-primary text-sm flex-1 justify-center"><Edit2 size={14} /> Edit</button>
                <button onClick={() => setViewCrop(null)} className="btn-ghost text-sm flex-1 justify-center border border-gray-200">Close</button>
              </div>
            </div>
          )}
        </Modal>

        {/* Delete Confirm */}
        <ConfirmDialog isOpen={!!deleteCrop} onClose={() => setDeleteCrop(null)} onConfirm={handleDelete}
          title="Delete Crop" message={`Are you sure you want to delete "${deleteCrop?.name}"? This action cannot be undone.`} confirmLabel="Delete" />
      </div>
    </DashboardLayout>
  )
}
