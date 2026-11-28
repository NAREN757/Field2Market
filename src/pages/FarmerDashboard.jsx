import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Wheat, Warehouse, Truck, TrendingUp, PlusCircle, Bell, ArrowRight, Eye } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import StatCard from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { cropService, storageService, transportService, enquiryService, notificationService } from '../services/dataService'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { mockMonthlySales, mockCropDistribution } from '../data/mockData'
import { showToast } from '../components/Toast'

export default function FarmerDashboard() {
  const { user } = useAuth()
  const [crops, setCrops] = useState([])
  const [storageBookings, setStorageBookings] = useState([])
  const [transportBookings, setTransportBookings] = useState([])
  const [enquiries, setEnquiries] = useState([])
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    if (user) {
      setCrops(cropService.getByFarmer(user.id))
      setStorageBookings(storageService.getByFarmer(user.id))
      setTransportBookings(transportService.getByFarmer(user.id))
      setEnquiries(enquiryService.getByFarmer(user.id))
      setNotifications(notificationService.getByUser(user.id))
    }
  }, [user])

  const totalQuantity = crops.reduce((sum, c) => sum + Number(c.quantity || 0), 0)
  const activeStorage = storageBookings.filter(b => ['confirmed', 'active'].includes(b.status)).length
  const activeTransport = transportBookings.filter(b => ['requested', 'confirmed', 'picked_up', 'in_transit'].includes(b.status)).length
  const unreadNotifs = notifications.filter(n => !n.isRead).length
  const totalSales = mockMonthlySales.reduce((s, m) => s + m.sales, 0)

  const statusColor = (s) => {
    const map = { pending: 'badge-yellow', confirmed: 'badge-green', active: 'badge-green', requested: 'badge-yellow', in_transit: 'badge-blue', delivered: 'badge-green', rejected: 'badge-red', completed: 'badge-green' }
    return map[s] || 'badge-gray'
  }
  const statusLabel = (s) => s?.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Good morning, {user?.name?.split(' ')[0]}! 👋</h1>
            <p className="text-sm text-gray-500 mt-0.5">Here's what's happening with your farm today.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/farmer/notifications" className="relative btn-ghost border border-gray-200">
              <Bell size={16} />
              {unreadNotifs > 0 && <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-bold">{unreadNotifs}</span>}
              Notifications
            </Link>
            <Link to="/farmer/crops" className="btn-primary">
              <PlusCircle size={16} /> Add Crop
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatCard title="Total Crops" value={crops.length} icon={Wheat} iconBg="bg-green-700" change="+2 this month" changeType="up" />
          <StatCard title="Total Quantity" value={`${totalQuantity.toLocaleString()}`} suffix=" qt" icon={TrendingUp} iconBg="bg-blue-600" />
          <StatCard title="Active Storage" value={activeStorage} icon={Warehouse} iconBg="bg-purple-600" />
          <StatCard title="Active Transport" value={activeTransport} icon={Truck} iconBg="bg-orange-500" />
          <StatCard title="Total Sales" value={`₹${(totalSales/1000).toFixed(0)}k`} icon={TrendingUp} iconBg="bg-emerald-600" change="+18% vs last month" changeType="up" />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Monthly Sales</h2>
              <span className="badge-green">Sample Data</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={mockMonthlySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v/1000}k`} />
                <Tooltip formatter={(v) => [`₹${v.toLocaleString()}`, 'Sales']} />
                <Bar dataKey="sales" fill="#166534" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Crop Distribution</h2>
              <span className="badge-green">By Quantity</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={mockCropDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                  {mockCropDistribution.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent data */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Crops */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Recent Crops</h2>
              <Link to="/farmer/crops" className="text-xs text-green-700 hover:underline flex items-center gap-1">View all <ArrowRight size={12} /></Link>
            </div>
            {crops.length === 0 ? (
              <div className="text-center py-8">
                <Wheat size={40} className="text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No crops listed yet.</p>
                <Link to="/farmer/crops" className="text-xs text-green-700 hover:underline mt-1 inline-block">Add your first crop</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {crops.slice(0, 4).map(crop => (
                  <div key={crop.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{crop.name} <span className="text-gray-400 font-normal">– {crop.variety}</span></p>
                      <p className="text-xs text-gray-500">{crop.quantity} {crop.unit} • ₹{crop.expectedPrice}/qt</p>
                    </div>
                    <span className={`badge-${crop.status === 'available' ? 'green' : crop.status === 'upcoming' ? 'yellow' : 'gray'}`}>
                      {crop.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Enquiries */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Buyer Enquiries</h2>
              <Link to="/farmer/enquiries" className="text-xs text-green-700 hover:underline flex items-center gap-1">View all <ArrowRight size={12} /></Link>
            </div>
            {enquiries.length === 0 ? (
              <div className="text-center py-8">
                <Bell size={40} className="text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No enquiries yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.slice(0, 4).map(e => (
                  <div key={e.id} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{e.buyerName}</p>
                      <p className="text-xs text-gray-500">{e.cropName} – {e.quantity} qt @ ₹{e.offeredPrice}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{e.createdAt}</p>
                    </div>
                    <span className={statusColor(e.status)}>{statusLabel(e.status)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Storage Bookings */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Storage Bookings</h2>
              <Link to="/farmer/storage" className="text-xs text-green-700 hover:underline flex items-center gap-1">View all <ArrowRight size={12} /></Link>
            </div>
            {storageBookings.length === 0 ? (
              <div className="text-center py-8">
                <Warehouse size={40} className="text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No storage bookings yet.</p>
                <Link to="/storage-facilities" className="text-xs text-green-700 hover:underline mt-1 inline-block">Find storage</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {storageBookings.slice(0, 3).map(b => (
                  <div key={b.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{b.warehouseName}</p>
                      <p className="text-xs text-gray-500">{b.cropType} – {b.quantity} qt • {b.duration} days • <span className="font-medium">₹{b.totalCost?.toLocaleString()}</span></p>
                    </div>
                    <span className={statusColor(b.status)}>{statusLabel(b.status)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Transport Bookings */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Transport Bookings</h2>
              <Link to="/farmer/transport" className="text-xs text-green-700 hover:underline flex items-center gap-1">View all <ArrowRight size={12} /></Link>
            </div>
            {transportBookings.length === 0 ? (
              <div className="text-center py-8">
                <Truck size={40} className="text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No transport bookings yet.</p>
                <Link to="/transport-booking" className="text-xs text-green-700 hover:underline mt-1 inline-block">Book transport</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {transportBookings.slice(0, 3).map(b => (
                  <div key={b.id} className="flex items-start justify-between p-3 bg-gray-50 rounded-lg gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900">{b.bookingRef}</p>
                      <p className="text-xs text-gray-500 truncate">{b.pickupLocation} → {b.destination}</p>
                      <p className="text-xs text-gray-400">{b.cropType} – {b.quantity} qt</p>
                    </div>
                    <span className={statusColor(b.status)}>{statusLabel(b.status)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
