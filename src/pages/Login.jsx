import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Leaf, Eye, EyeOff, AlertCircle, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { showToast } from '../components/Toast'
import LanguageSwitcher from '../components/LanguageSwitcher'

const DEMO_CREDENTIALS = [
  { role: 'Farmer', email: 'farmer@demo.com', password: 'farmer123' },
  { role: 'Buyer', email: 'buyer@demo.com', password: 'buyer123' },
  { role: 'Warehouse Owner', email: 'warehouse@demo.com', password: 'warehouse123' },
  { role: 'Transport Provider', email: 'transport@demo.com', password: 'transport123' },
  { role: 'Admin', email: 'admin@field2market.in', password: 'admin123' },
]

function dashboardPath(role) {
  const map = { farmer: '/farmer/dashboard', buyer: '/buyer/dashboard', warehouse_owner: '/warehouse/dashboard', transport_provider: '/transport/dashboard', admin: '/admin/dashboard' }
  return map[role] || '/'
}

export default function Login() {
  const { login } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password) e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const result = login(form.email.trim().toLowerCase(), form.password)
    setLoading(false)
    if (result.success) {
      showToast(`Welcome back, ${result.user.name.split(' ')[0]}!`)
      navigate(dashboardPath(result.user.role))
    } else {
      setErrors({ general: result.error })
    }
  }

  const quickLogin = (cred) => {
    setForm({ email: cred.email, password: cred.password })
  }

  return (
    <div className="min-h-screen bg-agri-bg flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-green-800 text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80')" }} />
        </div>
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 font-bold text-2xl mb-12">
            <div className="p-1.5 bg-white/20 rounded-lg"><Leaf size={22} /></div>
            Field2Market
          </Link>
          <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
          <p className="text-green-200 text-lg leading-relaxed">
            Sign in to access your dashboard and continue growing your farm business.
          </p>
        </div>
        <div className="relative z-10 space-y-3">
          {['Manage crops and storage', 'Book transport seamlessly', 'Connect with buyers', 'Track market prices'].map(f => (
            <div key={f} className="flex items-center gap-2 text-sm text-green-200">
              <div className="h-1.5 w-1.5 rounded-full bg-green-400" /> {f}
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="lg:hidden flex items-center gap-2 font-bold text-xl text-green-800">
              <div className="p-1.5 bg-green-800 rounded-lg"><Leaf size={18} className="text-white" /></div>
              Field2Market
            </Link>
            <div className="ml-auto">
              <LanguageSwitcher compact />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-1">{t.auth.signInTitle}</h1>
          <p className="text-sm text-gray-500 mb-6">
            {t.auth.noAccount} <Link to="/register" className="text-green-700 font-medium hover:underline">{t.auth.createFree}</Link>
          </p>

          {/* Demo credentials */}
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
            <p className="text-xs font-semibold text-green-800 mb-2">🔑 Demo Credentials (click to fill)</p>
            <div className="flex flex-wrap gap-1.5">
              {DEMO_CREDENTIALS.map(c => (
                <button key={c.role} onClick={() => quickLogin(c)}
                  className="text-xs bg-white border border-green-200 text-green-700 px-2.5 py-1 rounded-lg hover:bg-green-100 transition-colors font-medium">
                  {c.role}
                </button>
              ))}
            </div>
          </div>

          {errors.general && (
            <div className="mb-4 flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle size={16} className="text-red-500" />
              <span className="text-sm text-red-700">{errors.general}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email address</label>
              <input
                type="email" placeholder="you@example.com"
                value={form.email}
                onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: '' })) }}
                className={`input-field ${errors.email ? 'border-red-400 ring-1 ring-red-400' : ''}`}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="label mb-0">Password</label>
                <Link to="/forgot-password" className="text-xs text-green-700 hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'} placeholder="••••••••"
                  value={form.password}
                  onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(er => ({ ...er, password: '' })) }}
                  className={`input-field pr-10 ${errors.password ? 'border-red-400 ring-1 ring-red-400' : ''}`}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in…
                </span>
              ) : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-6">
            By signing in, you agree to our{' '}
            <a href="#" className="text-green-700 hover:underline">Terms of Service</a> and{' '}
            <a href="#" className="text-green-700 hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  )
}
