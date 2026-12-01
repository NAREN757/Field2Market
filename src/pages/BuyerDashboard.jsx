import React, { useState, useEffect } from 'react'
import { Search, ShoppingCart, MessageSquare, TrendingUp, Package, FileText, Wheat, ArrowRight } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import Modal from '../components/Modal'
import StatCard from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { cropService, enquiryService } from '../services/dataService'
import { mockPurchaseRequests, CROP_TYPES } from '../data/mockData'
import { showToast } from '../components/Toast'
import { EmptyState } from '../components/LoadingSpinner'
import { Link } from 'react-router-dom'

function statusColor(s) {
  return { pending: 'badge-yellow', accepted: 'badge-green', rejected: 'badge-red', completed: 'badge-green' }[s] || 'badge-gray'
}

function EnquiryForm({ crop, onSubmit, onCancel }) {
  const [form, setForm] = useState({ quantity: '', offeredPrice: '', message: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.quantity || Number(form.quantity) <= 0) e.quantity = 'Enter valid quantity'
    if (!form.offeredPrice || Number(form.offeredPrice) <= 0) e.offeredPrice = 'Enter valid price'
    if (!form.message.trim()) e.message = 'Please add a message'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({ ...form, quantity: Number(form.quantity), offeredPrice: Number(form.offeredPrice) })
  }

  const f = (k, v) => { setForm(p => ({ ...p, [k]: v })); setErrors(p => ({ ...p, [k]: '' })) }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-sm">
        <p className="font-semibold text-green-800">{crop.name} – {crop.variety}</p>
        <p className="text-green-700 text-xs">{crop.quantity} {crop.unit} available • Asking: ₹{crop.expectedPrice}/qt</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">Quantity (quintals) *</label>
          <input type="number" placeholder="50" value={form.quantity} onChange={e => f('quantity', e.target.value)} className={`input-field ${errors.quantity ? 'border-red-400' : ''}`} />
          {errors.quantity && <p className="text-xs text-red-600 mt-1">{errors.quantity}</p>}
        </div>
        <div>
          <label className="label">Offered Price (₹/qt) *</label>
          <input type="number" placeholder={crop.expectedPrice} value={form.offeredPrice} onChange={e => f('offeredPrice', e.target.value)} className={`input-field ${errors.offeredPrice ? 'border-red-400' : ''}`} />
          {errors.offeredPrice && <p className="text-xs text-red-600 mt-1">{errors.offeredPrice}</p>}
        </div>
      </div>

      {form.quantity && form.offeredPrice && (
        <div className="p-3 bg-gray-50 rounded-lg text-sm flex justify-between">
          <span className="text-gray-600">Total Value</span>
          <span className="font-bold text-green-700">₹{(Number(form.quantity) * Number(form.offeredPrice)).toLocaleString()}</span>
        </div>
      )}

      <div>
        <label className="label">Message to Farmer *</label>
        <textarea placeholder="Introduce yourself, explain your use case, payment terms, etc." value={form.message} onChange={e => f('message', e.target.value)} rows={4} className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`} />
        {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={onCancel} className="btn-ghost flex-1 justify-center">Cancel</button>
        <button type="submit" className="btn-primary flex-1 justify-center"><MessageSquare size={15} /> Send Enquiry</button>
      </div>
    </form>
  )
}

export default function BuyerDashboard({ defaultTab = 'browse' }) {
  const { user } = useAuth()
  const [crops, setCrops] = useState([])
  const [enquiries, setEnquiries] = useState([])
  const [search, setSearch] = useState('')
  const [filterCrop, setFilterCrop] = useState('all')
  const [filterLoc, setFilterLoc] = useState('')
  const [enquiryTarget, setEnquiryTarget] = useState(null)
  const [activeTab, setActiveTab] = useState(defaultTab)

  useEffect(() => { setActiveTab(defaultTab) }, [defaultTab])

  const load = () => {
    setCrops(cropService.getAll().filter(c => c.status === 'available'))
    if (user) setEnquiries(enquiryService.getByBuyer(user.id))
  }
  useEffect(() => { load() }, [user])

  const filteredCrops = crops.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.location?.toLowerCase().includes(search.toLowerCase())
    const matchCrop = filterCrop === 'all' || c.name === filterCrop
    const matchLoc = !filterLoc || c.location?.toLowerCase().includes(filterLoc.toLowerCase())
    return matchSearch && matchCrop && matchLoc
  })

  const handleEnquiry = (formData) => {
    enquiryService.create({
      buyerId: user.id,
      buyerName: user.name,
      buyerLocation: user.location,
      farmerId: enquiryTarget.farmerId,
      cropId: enquiryTarget.id,
      cropName: enquiryTarget.name,
      ...formData,
    })
    showToast('Enquiry sent to farmer!')
    load()
    setEnquiryTarget(null)
  }

  const myOrders = mockPurchaseRequests.filter(o => o.buyerId === 8) // sample buyer

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Buyer Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome, {user?.name}! Browse available crops and connect with farmers.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="Available Crops" value={crops.length} icon={Wheat} iconBg="bg-green-700" />
          <StatCard title="My Enquiries" value={enquiries.length} icon={MessageSquare} iconBg="bg-blue-600" />
          <StatCard title="Purchase Orders" value={myOrders.length} icon={ShoppingCart} iconBg="bg-purple-600" />
          <StatCard title="Completed" value={myOrders.filter(o => o.status === 'completed').length} icon={Package} iconBg="bg-emerald-600" />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6 gap-1">
          {[['browse', 'Browse Crops'], ['enquiries', 'My Enquiries'], ['orders', 'Purchase Orders']].map(([k, l]) => (
            <button key={k} onClick={() => setActiveTab(k)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${activeTab === k ? 'border-green-700 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              {l}
            </button>
          ))}
        </div>

        {activeTab === 'browse' && (
          <>
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search crops or location…" value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
              </div>
              <select value={filterCrop} onChange={e => setFilterCrop(e.target.value)} className="input-field sm:w-40">
                <option value="all">All Crops</option>
                {CROP_TYPES.map(c => <option key={c}>{c}</option>)}
              </select>
              <input type="text" placeholder="Filter by location" value={filterLoc} onChange={e => setFilterLoc(e.target.value)} className="input-field sm:w-44" />
            </div>

            {filteredCrops.length === 0 ? (
              <div className="card"><EmptyState icon={Wheat} title="No crops available" description="No crops match your search criteria." /></div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredCrops.map(crop => (
                  <div key={crop.id} className="card hover:shadow-md transition-shadow flex flex-col">
                    {crop.imageUrl && (
                      <div className="rounded-lg overflow-hidden h-36 mb-3">
                        <img src={crop.imageUrl} alt={crop.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{crop.name}</h3>
                        {crop.variety && <p className="text-xs text-gray-500">{crop.variety}</p>}
                      </div>
                      <span className="text-lg font-bold text-green-700">₹{crop.expectedPrice}<span className="text-xs text-gray-400 font-normal">/qt</span></span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs mb-3 flex-1">
                      <div className="bg-gray-50 rounded p-1.5"><span className="text-gray-400">Qty: </span><span className="font-medium">{crop.quantity} {crop.unit}</span></div>
                      <div className="bg-gray-50 rounded p-1.5"><span className="text-gray-400">From: </span><span className="font-medium">{crop.availableFrom}</span></div>
                      <div className="bg-gray-50 rounded p-1.5 col-span-2"><span className="text-gray-400">Location: </span><span className="font-medium">{crop.location}</span></div>
                    </div>
                    {crop.description && <p className="text-xs text-gray-500 mb-3 line-clamp-2">{crop.description}</p>}
                    <button onClick={() => setEnquiryTarget(crop)} className="btn-primary w-full justify-center text-sm mt-auto">
                      <MessageSquare size={14} /> Send Enquiry
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'enquiries' && (
          <div>
            {enquiries.length === 0 ? (
              <div className="card"><EmptyState icon={MessageSquare} title="No enquiries yet" description="Send enquiries to farmers from the Browse tab." /></div>
            ) : (
              <div className="card overflow-hidden p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b"><tr>{['Crop', 'Farmer', 'Qty', 'Offered', 'Date', 'Status'].map(h => <th key={h} className="table-header">{h}</th>)}</tr></thead>
                    <tbody>
                      {enquiries.map(e => (
                        <tr key={e.id} className="table-row">
                          <td className="table-cell font-medium">{e.cropName}</td>
                          <td className="table-cell text-gray-500">ID: {e.farmerId}</td>
                          <td className="table-cell">{e.quantity} qt</td>
                          <td className="table-cell font-medium text-green-700">₹{e.offeredPrice}/qt</td>
                          <td className="table-cell text-gray-400 text-xs">{e.createdAt}</td>
                          <td className="table-cell"><span className={statusColor(e.status)}>{e.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-4">
            {myOrders.map(o => (
              <div key={o.id} className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{o.cropName}</h3>
                    <span className={statusColor(o.status)}>{o.status}</span>
                  </div>
                  <p className="text-sm text-gray-600">Farmer: {o.farmerName} • {o.location}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{o.quantity} qt @ ₹{o.offeredPrice}/qt • {o.createdAt}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">Total Value</p>
                  <p className="text-xl font-bold text-green-700">₹{o.totalValue.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Enquiry Modal */}
        <Modal isOpen={!!enquiryTarget} onClose={() => setEnquiryTarget(null)} title="Send Purchase Enquiry">
          {enquiryTarget && <EnquiryForm crop={enquiryTarget} onSubmit={handleEnquiry} onCancel={() => setEnquiryTarget(null)} />}
        </Modal>
      </div>
    </DashboardLayout>
  )
}
