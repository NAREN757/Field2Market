import React, { useState, useEffect } from 'react'
import { Bell, CheckCheck, Package, Truck, Warehouse, TrendingUp, User } from 'lucide-react'
import DashboardLayout from '../layouts/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { notificationService } from '../services/dataService'
import { showToast } from '../components/Toast'
import { EmptyState } from '../components/LoadingSpinner'

const typeIcons = { enquiry: Package, booking: Warehouse, transport: Truck, price: TrendingUp, system: Bell, user: User }
const typeColors = { enquiry: 'bg-blue-100 text-blue-700', booking: 'bg-purple-100 text-purple-700', transport: 'bg-orange-100 text-orange-700', price: 'bg-green-100 text-green-700', system: 'bg-gray-100 text-gray-700', user: 'bg-pink-100 text-pink-700' }

function formatTime(dt) {
  const diff = Date.now() - new Date(dt).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

export default function NotificationsPage() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])

  const load = () => { if (user) setNotifications(notificationService.getByUser(user.id)) }
  useEffect(() => { load() }, [user])

  const handleMarkRead = (id) => {
    notificationService.markRead(id)
    load()
  }

  const handleMarkAll = () => {
    notificationService.markAllRead()
    load()
    showToast('All notifications marked as read.')
  }

  const unread = notifications.filter(n => !n.isRead).length

  return (
    <DashboardLayout>
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
            <p className="text-sm text-gray-500 mt-0.5">{unread} unread notification{unread !== 1 ? 's' : ''}</p>
          </div>
          {unread > 0 && (
            <button onClick={handleMarkAll} className="btn-ghost text-sm border border-gray-200">
              <CheckCheck size={15} /> Mark All Read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="card"><EmptyState icon={Bell} title="No notifications" description="You're all caught up! Notifications will appear here." /></div>
        ) : (
          <div className="space-y-2">
            {notifications.map(n => {
              const Icon = typeIcons[n.type] || Bell
              return (
                <div key={n.id} onClick={() => !n.isRead && handleMarkRead(n.id)}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${n.isRead ? 'bg-white border-gray-100' : 'bg-green-50 border-green-200 hover:bg-green-100'}`}>
                  <div className={`p-2 rounded-lg flex-shrink-0 ${typeColors[n.type] || 'bg-gray-100 text-gray-700'}`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm leading-relaxed ${n.isRead ? 'text-gray-600' : 'text-gray-900 font-medium'}`}>{n.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{formatTime(n.createdAt)}</p>
                  </div>
                  {!n.isRead && <div className="h-2 w-2 bg-green-600 rounded-full flex-shrink-0 mt-1.5" />}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
