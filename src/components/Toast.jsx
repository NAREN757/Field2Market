import React, { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react'

let toastQueue = []
let listeners = []

export function showToast(message, type = 'success') {
  const toast = { id: Date.now(), message, type }
  toastQueue = [...toastQueue, toast]
  listeners.forEach(fn => fn([...toastQueue]))
  setTimeout(() => {
    toastQueue = toastQueue.filter(t => t.id !== toast.id)
    listeners.forEach(fn => fn([...toastQueue]))
  }, 4000)
}

const icons = { success: CheckCircle, error: XCircle, info: Info, warning: AlertTriangle }
const colors = {
  success: 'bg-green-50 border-green-200 text-green-800',
  error: 'bg-red-50 border-red-200 text-red-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800',
  warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
}
const iconColors = { success: 'text-green-500', error: 'text-red-500', info: 'text-blue-500', warning: 'text-yellow-500' }

export default function ToastContainer() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    listeners.push(setToasts)
    return () => { listeners = listeners.filter(fn => fn !== setToasts) }
  }, [])

  const dismiss = (id) => {
    toastQueue = toastQueue.filter(t => t.id !== id)
    listeners.forEach(fn => fn([...toastQueue]))
  }

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-80">
      {toasts.map(toast => {
        const Icon = icons[toast.type] || CheckCircle
        return (
          <div key={toast.id} className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg animate-slide-in ${colors[toast.type]}`}>
            <Icon size={18} className={`mt-0.5 flex-shrink-0 ${iconColors[toast.type]}`} />
            <span className="text-sm flex-1 font-medium">{toast.message}</span>
            <button onClick={() => dismiss(toast.id)} className="flex-shrink-0 opacity-60 hover:opacity-100">
              <X size={16} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
