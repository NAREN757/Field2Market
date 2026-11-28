import React from 'react'
import Sidebar from '../components/Sidebar'
import { useAuth } from '../context/AuthContext'

export default function DashboardLayout({ children }) {
  const { user } = useAuth()
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role={user?.role} />
      <div className="flex-1 min-w-0 lg:overflow-y-auto">
        <div className="pt-14 lg:pt-0">
          {children}
        </div>
      </div>
    </div>
  )
}
