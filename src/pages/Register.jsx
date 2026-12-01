import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Leaf, Eye, EyeOff, AlertCircle, ArrowRight, CheckCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { showToast } from '../components/Toast'
import LanguageSwitcher from '../components/LanguageSwitcher'

const ROLES = [
  { value: 'farmer', label: 'Farmer', desc: 'Sell crops, book storage & transport' },
  { value: 'buyer', label: 'Buyer', desc: 'Browse and purchase agricultural produce' },
  { value: 'warehouse_owner', label: 'Warehouse Owner', desc: 'List and manage storage facilities' },
  { value: 'transport_provider', label: 'Transport Provider', desc: 'Register vehicles and accept requests' },
]

function dashboardPath(role) {
  const map = { farmer: '/farmer/dashboard', buyer: '/buyer/dashboard', warehouse_owner: '/warehouse/dashboard', transport_provider: '/transport/dashboard' }
  return map[role] || '/'
}

export default function Register() {
  const { register } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '', role: '', location: '', agreeTerms: false })
  const [errors, setErrors] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  const validateStep1 = () => {
    const e = {}
    if (!form.role) e.role = 'Please select a role'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep2 = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters'
    if (!form.confirmPassword) e.confirmPassword = 'Please confirm your password'
    else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'
    if (!form.location.trim()) e.location = 'Location is required'
    if (!form.agreeTerms) e.agreeTerms = 'You must agree to the terms'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (validateStep1()) setStep(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep2()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const result = register({ name: form.name.trim(), email: form.email.trim().toLowerCase(), phone: form.phone.trim(), password: form.password, role: form.role, location: form.location.trim() })
    setLoading(false)
    if (result.success) {
      showToast(`Welcome to Field2Market, ${result.user.name.split(' ')[0]}!`)
      navigate(dashboardPath(result.user.role))
    } else {
      setErrors({ general: result.error })
    }
  }

  const setField = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: '' }))
  }

  return (
    <div className="min-h-screen bg-agri-bg flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-5/12 bg-green-800 text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${import.meta.env.BASE_URL}images/farmers-field.jpg')` }} />
        </div>
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2 font-bold text-2xl mb-12">
            <div className="p-1.5 bg-white/20 rounded-lg"><Leaf size={22} /></div>
            Field2Market
          </Link>
          <h2 className="text-3xl font-bold mb-4">Join 12,500+ Farmers</h2>
          <p className="text-green-200 text-lg leading-relaxed">
            Create your free account and start connecting with buyers, warehouses, and transport providers.
          </p>
        </div>
        <div className="relative z-10">
          {/* Progress indicator */}
          <div className="flex items-center gap-3 mb-6">
            <div className={`flex items-center gap-2 text-sm ${step >= 1 ? 'text-white' : 'text-green-500'}`}>
              <div className={`h-7 w-7 rounded-full flex items-center justify-center font-bold text-xs ${step >= 1 ? 'bg-white text-green-800' : 'bg-green-700 text-green-400'}`}>
                {step > 1 ? <CheckCircle size={14} /> : '1'}
              </div>
              Select Role
            </div>
            <div className="flex-1 h-px bg-green-600" />
            <div className={`flex items-center gap-2 text-sm ${step >= 2 ? 'text-white' : 'text-green-500'}`}>
              <div className={`h-7 w-7 rounded-full flex items-center justify-center font-bold text-xs ${step >= 2 ? 'bg-white text-green-800' : 'bg-green-700 text-green-400'}`}>2</div>
              Your Details
            </div>
          </div>
          <div className="space-y-2">
            {['Free to register', 'No hidden charges', 'Cancel anytime', 'Secure & private'].map(f => (
              <div key={f} className="flex items-center gap-2 text-sm text-green-200">
                <CheckCircle size={14} className="text-green-400" /> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="lg:hidden flex items-center gap-2 font-bold text-xl text-green-800">
              <div className="p-1.5 bg-green-800 rounded-lg"><Leaf size={18} className="text-white" /></div>
              Field2Market
            </Link>
            <div className="ml-auto">
              <LanguageSwitcher compact />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-1">{t.auth.createAccountTitle}</h1>
          <p className="text-sm text-gray-500 mb-6">
            {t.auth.haveAccount} <Link to="/login" className="text-green-700 font-medium hover:underline">{t.auth.signInLink}</Link>
          </p>

          {errors.general && (
            <div className="mb-4 flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle size={16} className="text-red-500" />
              <span className="text-sm text-red-700">{errors.general}</span>
            </div>
          )}

          {step === 1 ? (
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Step 1: Choose your role</p>
              <div className="grid grid-cols-1 gap-3 mb-6">
                {ROLES.map(r => (
                  <button
                    key={r.value}
                    onClick={() => setField('role', r.value)}
                    className={`text-left p-4 rounded-xl border-2 transition-all ${
                      form.role === r.value
                        ? 'border-green-700 bg-green-50'
                        : 'border-gray-200 hover:border-green-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`font-semibold text-sm ${form.role === r.value ? 'text-green-800' : 'text-gray-900'}`}>{r.label}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
                      </div>
                      {form.role === r.value && <CheckCircle size={18} className="text-green-700" />}
                    </div>
                  </button>
                ))}
              </div>
              {errors.role && <p className="mb-3 text-xs text-red-600">{errors.role}</p>}
              <button onClick={handleNext} className="btn-primary w-full justify-center py-3 text-base">
                Continue <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                Step 2: Your details
                <button type="button" onClick={() => setStep(1)} className="ml-2 text-green-700 hover:underline text-xs font-normal">
                  (Change role)
                </button>
              </p>

              <div>
                <label className="label">Full Name</label>
                <input type="text" placeholder="Ramesh Kumar" value={form.name}
                  onChange={e => setField('name', e.target.value)}
                  className={`input-field ${errors.name ? 'border-red-400' : ''}`} />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className="label">Email Address</label>
                <input type="email" placeholder="you@example.com" value={form.email}
                  onChange={e => setField('email', e.target.value)}
                  className={`input-field ${errors.email ? 'border-red-400' : ''}`} />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className="label">Mobile Number</label>
                <input type="tel" placeholder="98765 43210" value={form.phone}
                  onChange={e => setField('phone', e.target.value)}
                  className={`input-field ${errors.phone ? 'border-red-400' : ''}`} />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>

              <div>
                <label className="label">Location (City, State)</label>
                <input type="text" placeholder="Ludhiana, Punjab" value={form.location}
                  onChange={e => setField('location', e.target.value)}
                  className={`input-field ${errors.location ? 'border-red-400' : ''}`} />
                {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
              </div>

              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <input type={showPw ? 'text' : 'password'} placeholder="Min. 8 characters" value={form.password}
                    onChange={e => setField('password', e.target.value)}
                    className={`input-field pr-10 ${errors.password ? 'border-red-400' : ''}`} />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
              </div>

              <div>
                <label className="label">Confirm Password</label>
                <input type="password" placeholder="Re-enter password" value={form.confirmPassword}
                  onChange={e => setField('confirmPassword', e.target.value)}
                  className={`input-field ${errors.confirmPassword ? 'border-red-400' : ''}`} />
                {errors.confirmPassword && <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>}
              </div>

              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.agreeTerms}
                    onChange={e => setField('agreeTerms', e.target.checked)}
                    className="mt-0.5 h-4 w-4 text-green-700 rounded border-gray-300" />
                  <span className="text-xs text-gray-600">
                    I agree to the{' '}
                    <a href="#" className="text-green-700 hover:underline">Terms of Service</a> and{' '}
                    <a href="#" className="text-green-700 hover:underline">Privacy Policy</a>
                  </span>
                </label>
                {errors.agreeTerms && <p className="mt-1 text-xs text-red-600">{errors.agreeTerms}</p>}
              </div>

              <button type="submit" disabled={loading}
                className="btn-primary w-full justify-center py-3 text-base disabled:opacity-60">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating Account…
                  </span>
                ) : <>Create Account <ArrowRight size={18} /></>}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
