import React, { useState, useEffect } from 'react'
import { Users, Wheat, Warehouse, Truck, BarChart2, Check, X, Search, Shield, AlertTriangle, TrendingUp } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import StatCard from '../components/StatCard'
import { ConfirmDialog } from '../components/Modal'
import { mockAdminStats, mockUsers, mockWarehouses, mockRecentActivity } from '../data/mockData'
import { cropService, storageService, transportService } from '../services/dataService'
import { showToast } from '../components/Toast'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

const USER_ROLE_COLORS = {
  farmer: 'badge-green',
  buyer: 'badge-blue',
  warehouse_owner: 'badge-yellow',
  transport_provider: 'badge-gray',
  admin: 'badge-red',
}

const ROLE_PIE_DATA = [
  { name: 'Farmers', value: mockAdminStats.farmers, color: '#166534' },
  { name: 'Buyers', value: mockAdminStats.buyers, color: '#2563eb' },
  { name: 'Warehouses', value: mockAdminStats.warehouseOwners, color: '#9333ea' },
  { name: 'Transport', value: mockAdminStats.transportProviders, color: '#ea580c' },
]

const MONTHLY_PLATFORM_ACTIVITY = [
  { month: 'Jun', bookings: 95, crops: 420 },
  { month: 'Jul', bookings: 120, crops: 480 },
  { month: 'Aug', bookings: 138, crops: 510 },
  { month: 'Sep', bookings: 162, crops: 590 },
  { month: 'Oct', bookings: 185, crops: 670 },
  { month: 'Nov', bookings: 192, crops: 751 },
]

const INITIAL_ISSUES = [
  { id: 1, title: 'Delayed pickup for TB-2026-001', reporter: 'Harjinder Singh', type: 'Transport', priority: 'High', status: 'open', date: '2026-11-24' },
  { id: 2, title: 'Temperature fluctuation alert at Cold Storage', reporter: 'Vinod Kumar', type: 'Storage', priority: 'Medium', status: 'open', date: '2026-11-22' },
  { id: 3, title: 'Buyer verification document pending', reporter: 'AgroExport Ltd', type: 'Account', priority: 'Low', status: 'resolved', date: '2026-11-18' },
]

export default function AdminDashboard({ defaultTab = 'overview' }) {
  const [activeTab, setActiveTab] = useState(defaultTab)
  useEffect(() => { setActiveTab(defaultTab) }, [defaultTab])
  const [users, setUsers] = useState(mockUsers)
  const [warehouses, setWarehouses] = useState(mockWarehouses.map((w, i) => ({ ...w, approvalStatus: i === 2 ? 'pending' : 'approved' })))
  const [issues, setIssues] = useState(INITIAL_ISSUES)
  const [userSearch, setUserSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [confirmUser, setConfirmUser] = useState(null)

  const crops = cropService.getAll()
  const storageBookings = storageService.getAll()
  const transportBookings = transportService.getAll()

  const filteredUsers = users.filter(u => {
    const matchSearch = !userSearch || u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase())
    const matchRole = roleFilter === 'all' || u.role === roleFilter
    return matchSearch && matchRole
  })

  const toggleUserStatus = (u) => {
    const next = u.status === 'active' ? 'suspended' : 'active'
    setUsers(prev => prev.map(item => item.id === u.id ? { ...item, status: next } : item))
    showToast(`User ${u.name} marked as ${next}.`, next === 'active' ? 'success' : 'info')
  }

  const handleWarehouseApproval = (id, status) => {
    setWarehouses(prev => prev.map(w => w.id === id ? { ...w, approvalStatus: status } : w))
    showToast(`Warehouse ${status}!`, status === 'approved' ? 'success' : 'info')
  }

  const resolveIssue = (id) => {
    setIssues(prev => prev.map(i => i.id === id ? { ...i, status: 'resolved' } : i))
    showToast('Issue marked as resolved!')
  }

  const tabs = [
    ['overview', 'Overview'],
    ['users', 'Users'],
    ['warehouses', 'Warehouses'],
    ['crops', 'Crop Listings'],
    ['bookings', 'Bookings & Transport'],
    ['issues', 'Reported Issues'],
  ]

  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-500">Platform-wide operations, approvals, and analytics</p>
          </div>
          <span className="badge-green self-start sm:self-auto px-3 py-1 text-xs">
            <Shield size={13} className="mr-1" /> System Healthy
          </span>
        </div>

        {/* Top Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="Total Users" value={mockAdminStats.totalUsers.toLocaleString()} icon={Users} iconBg="bg-green-700" change="+84 this month" changeType="up" />
          <StatCard title="Crop Listings" value={mockAdminStats.totalCrops.toLocaleString()} icon={Wheat} iconBg="bg-amber-600" change="+12% vs last mo" changeType="up" />
          <StatCard title="Total Bookings" value={mockAdminStats.totalBookings.toLocaleString()} icon={Warehouse} iconBg="bg-purple-600" />
          <StatCard title="Active Transports" value={mockAdminStats.activeTransports} icon={Truck} iconBg="bg-orange-500" />
        </div>

        {/* Role breakdown mini cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'Farmers', val: mockAdminStats.farmers, color: 'text-green-700 bg-green-50 border-green-100' },
            { label: 'Buyers', val: mockAdminStats.buyers, color: 'text-blue-700 bg-blue-50 border-blue-100' },
            { label: 'Warehouse Owners', val: mockAdminStats.warehouseOwners, color: 'text-purple-700 bg-purple-50 border-purple-100' },
            { label: 'Transport Providers', val: mockAdminStats.transportProviders, color: 'text-orange-700 bg-orange-50 border-orange-100' },
          ].map(item => (
            <div key={item.label} className={`rounded-xl border p-4 ${item.color}`}>
              <p className="text-xs font-medium opacity-80">{item.label}</p>
              <p className="text-xl font-bold mt-1">{item.val.toLocaleString()}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-gray-200 mb-6 gap-1">
          {tabs.map(([k, l]) => (
            <button
              key={k}
              onClick={() => setActiveTab(k)}
              className={`px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                activeTab === k ? 'border-green-700 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Tab: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-gray-900">Platform Growth (Sample Data)</h2>
                  <span className="badge-green">6 Months</span>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={MONTHLY_PLATFORM_ACTIVITY}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="crops" name="Crop Listings" fill="#166534" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="bookings" name="Bookings" fill="#4ade80" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="card">
                <h2 className="font-semibold text-gray-900 mb-4">User Distribution</h2>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={ROLE_PIE_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                      {ROLE_PIE_DATA.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <h2 className="font-semibold text-gray-900 mb-4">Recent Platform Activity</h2>
              <div className="space-y-3">
                {mockRecentActivity.map(act => (
                  <div key={act.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg text-green-700">
                        <TrendingUp size={15} />
                      </div>
                      <span className="text-sm text-gray-800">{act.desc}</span>
                    </div>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Users */}
        {activeTab === 'users' && (
          <div>
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search users by name or email…" value={userSearch} onChange={e => setUserSearch(e.target.value)} className="input-field pl-9" />
              </div>
              <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="input-field sm:w-48">
                <option value="all">All Roles</option>
                <option value="farmer">Farmer</option>
                <option value="buyer">Buyer</option>
                <option value="warehouse_owner">Warehouse Owner</option>
                <option value="transport_provider">Transport Provider</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="card overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>{['Name', 'Email', 'Role', 'Location', 'Joined', 'Status', 'Action'].map(h => <th key={h} className="table-header">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map(u => (
                      <tr key={u.id} className="table-row">
                        <td className="table-cell font-medium text-gray-900">{u.name}</td>
                        <td className="table-cell text-gray-500">{u.email}</td>
                        <td className="table-cell"><span className={USER_ROLE_COLORS[u.role] || 'badge-gray'}>{u.role.replace('_', ' ')}</span></td>
                        <td className="table-cell text-gray-500">{u.location || '—'}</td>
                        <td className="table-cell text-gray-400 text-xs">{u.joinDate}</td>
                        <td className="table-cell"><span className={u.status === 'active' ? 'badge-green' : u.status === 'pending' ? 'badge-yellow' : 'badge-red'}>{u.status}</span></td>
                        <td className="table-cell">
                          {u.role !== 'admin' && (
                            <button onClick={() => setConfirmUser(u)} className="text-xs font-medium text-green-700 hover:underline">
                              {u.status === 'active' ? 'Suspend' : 'Activate'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Warehouses */}
        {activeTab === 'warehouses' && (
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>{['Warehouse', 'Location', 'Type', 'Capacity', 'Rate', 'Approval', 'Actions'].map(h => <th key={h} className="table-header">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {warehouses.map(w => (
                    <tr key={w.id} className="table-row">
                      <td className="table-cell font-medium text-gray-900">{w.name}</td>
                      <td className="table-cell text-gray-500">{w.location}</td>
                      <td className="table-cell">{w.storageType}</td>
                      <td className="table-cell">{w.availableCapacity.toLocaleString()} / {w.totalCapacity.toLocaleString()} qt</td>
                      <td className="table-cell">₹{w.pricePerDay}/qt/d</td>
                      <td className="table-cell">
                        <span className={w.approvalStatus === 'approved' ? 'badge-green' : w.approvalStatus === 'pending' ? 'badge-yellow' : 'badge-red'}>
                          {w.approvalStatus}
                        </span>
                      </td>
                      <td className="table-cell">
                        <div className="flex gap-1">
                          {w.approvalStatus !== 'approved' && (
                            <button onClick={() => handleWarehouseApproval(w.id, 'approved')} className="p-1.5 hover:bg-green-50 text-green-700 rounded-lg" title="Approve"><Check size={15} /></button>
                          )}
                          {w.approvalStatus !== 'rejected' && (
                            <button onClick={() => handleWarehouseApproval(w.id, 'rejected')} className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg" title="Reject"><X size={15} /></button>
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

        {/* Tab: Crop Listings */}
        {activeTab === 'crops' && (
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>{['Crop', 'Variety', 'Quantity', 'Expected Price', 'Location', 'Harvest Date', 'Status'].map(h => <th key={h} className="table-header">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {crops.map(c => (
                    <tr key={c.id} className="table-row">
                      <td className="table-cell font-medium text-gray-900">{c.name}</td>
                      <td className="table-cell text-gray-500">{c.variety || '—'}</td>
                      <td className="table-cell">{c.quantity} {c.unit}</td>
                      <td className="table-cell font-medium text-green-700">₹{c.expectedPrice}/qt</td>
                      <td className="table-cell text-gray-500">{c.location}</td>
                      <td className="table-cell text-xs text-gray-400">{c.harvestDate}</td>
                      <td className="table-cell"><span className={c.status === 'available' ? 'badge-green' : 'badge-yellow'}>{c.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Bookings & Transport */}
        {activeTab === 'bookings' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Storage Bookings ({storageBookings.length})</h3>
              <div className="space-y-3">
                {storageBookings.map(b => (
                  <div key={b.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg text-sm">
                    <div>
                      <p className="font-medium text-gray-900">{b.warehouseName}</p>
                      <p className="text-xs text-gray-500">{b.bookingRef} • {b.cropType} ({b.quantity} qt)</p>
                    </div>
                    <span className={b.status === 'confirmed' || b.status === 'active' ? 'badge-green' : 'badge-yellow'}>{b.status}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Transport Bookings ({transportBookings.length})</h3>
              <div className="space-y-3">
                {transportBookings.map(t => (
                  <div key={t.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg text-sm">
                    <div>
                      <p className="font-medium text-gray-900">{t.bookingRef} ({t.vehicleNumber})</p>
                      <p className="text-xs text-gray-500">{t.pickupLocation} → {t.destination}</p>
                    </div>
                    <span className={t.status === 'delivered' ? 'badge-green' : 'badge-blue'}>{t.status.replace('_', ' ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Reported Issues */}
        {activeTab === 'issues' && (
          <div className="space-y-3">
            {issues.map(issue => (
              <div key={issue.id} className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${issue.status === 'open' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                    <AlertTriangle size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{issue.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Reported by {issue.reporter} • {issue.type} • {issue.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={issue.priority === 'High' ? 'badge-red' : issue.priority === 'Medium' ? 'badge-yellow' : 'badge-gray'}>{issue.priority}</span>
                  <span className={issue.status === 'open' ? 'badge-yellow' : 'badge-green'}>{issue.status}</span>
                  {issue.status === 'open' && (
                    <button onClick={() => resolveIssue(issue.id)} className="btn-primary text-xs py-1.5 px-3">Resolve</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <ConfirmDialog
          isOpen={!!confirmUser}
          onClose={() => setConfirmUser(null)}
          onConfirm={() => toggleUserStatus(confirmUser)}
          title={confirmUser?.status === 'active' ? 'Suspend User' : 'Activate User'}
          message={`Are you sure you want to ${confirmUser?.status === 'active' ? 'suspend' : 'activate'} ${confirmUser?.name}?`}
          confirmLabel={confirmUser?.status === 'active' ? 'Suspend' : 'Activate'}
          danger={confirmUser?.status === 'active'}
        />
      </div>
    </DashboardLayout>
  )
}
