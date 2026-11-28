import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Leaf, ArrowLeft, Mail, CheckCircle } from 'lucide-react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return setError('Email is required')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Enter a valid email')
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-agri-bg flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-800 justify-center mb-8">
          <div className="p-1.5 bg-green-800 rounded-lg"><Leaf size={18} className="text-white" /></div>
          Field2Market
        </Link>

        {submitted ? (
          <div className="card text-center">
            <div className="inline-flex p-4 bg-green-100 rounded-full mb-4">
              <CheckCircle size={32} className="text-green-700" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Check your email</h2>
            <p className="text-sm text-gray-600 mb-6">
              We've sent a password reset link to <strong>{email}</strong>.
              Please check your inbox and spam folder.
            </p>
            <Link to="/login" className="btn-primary w-full justify-center">
              Back to Sign In
            </Link>
          </div>
        ) : (
          <div className="card">
            <div className="inline-flex p-3 bg-green-100 rounded-xl mb-4">
              <Mail size={24} className="text-green-700" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Forgot Password?</h2>
            <p className="text-sm text-gray-500 mb-6">Enter your registered email to receive a reset link.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Email Address</label>
                <input type="email" placeholder="you@example.com" value={email}
                  onChange={e => { setEmail(e.target.value); setError('') }}
                  className={`input-field ${error ? 'border-red-400' : ''}`} />
                {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-2.5 disabled:opacity-60">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending…
                  </span>
                ) : 'Send Reset Link'}
              </button>
            </form>

            <div className="mt-4 text-center">
              <Link to="/login" className="text-sm text-green-700 hover:underline inline-flex items-center gap-1">
                <ArrowLeft size={14} /> Back to Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
