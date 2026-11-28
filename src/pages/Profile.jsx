import React, { useState } from 'react'
import { User, Phone, Mail, MapPin, Save } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { showToast } from '../components/Toast'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return showToast('Name cannot be empty', 'error')
    updateProfile(form)
    showToast('Profile updated successfully!')
  }

  return (
    <DashboardLayout>
      <div className="p-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">My Profile</h1>
        <p className="text-sm text-gray-500 mb-6">Manage your account details</p>

        <div className="card">
          <div className="flex items-center gap-4 pb-6 mb-6 border-b border-gray-100">
            <div className="h-16 w-16 bg-green-800 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{user?.name}</h2>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <span className="badge-green mt-1 capitalize">{user?.role?.replace('_', ' ')}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label flex items-center gap-1.5"><User size={14} /> Full Name</label>
              <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" />
            </div>
            <div>
              <label className="label flex items-center gap-1.5"><Mail size={14} /> Email Address</label>
              <input type="email" value={user?.email || ''} disabled className="input-field bg-gray-50 text-gray-400 cursor-not-allowed" />
            </div>
            <div>
              <label className="label flex items-center gap-1.5"><Phone size={14} /> Phone Number</label>
              <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="input-field" />
            </div>
            <div>
              <label className="label flex items-center gap-1.5"><MapPin size={14} /> Location</label>
              <input type="text" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="input-field" />
            </div>
            <div className="pt-2">
              <button type="submit" className="btn-primary"><Save size={15} /> Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
