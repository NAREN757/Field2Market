import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({ title, value, icon: Icon, iconBg, change, changeType, suffix = '' }) {
  return (
    <div className="stat-card">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}{suffix}</p>
        {change !== undefined && (
          <div className={`flex items-center gap-1 mt-1.5 text-xs font-medium ${
            changeType === 'up' ? 'text-green-600' : changeType === 'down' ? 'text-red-500' : 'text-gray-500'
          }`}>
            {changeType === 'up' ? <TrendingUp size={12} /> : changeType === 'down' ? <TrendingDown size={12} /> : <Minus size={12} />}
            {change}
          </div>
        )}
      </div>
      <div className={`p-3 rounded-xl ${iconBg}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  )
}
