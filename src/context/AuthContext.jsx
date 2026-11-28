import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Demo users for frontend prototype
const DEMO_USERS = [
  { id: 1, name: 'Admin User', email: 'admin@field2market.in', password: 'admin123', role: 'admin', phone: '+91 90000 00001', location: 'Mumbai' },
  { id: 2, name: 'Harjinder Singh', email: 'farmer@demo.com', password: 'farmer123', role: 'farmer', phone: '+91 98765 11111', location: 'Ludhiana, Punjab' },
  { id: 3, name: 'Suresh Patil', email: 'warehouse@demo.com', password: 'warehouse123', role: 'warehouse_owner', phone: '+91 87654 22222', location: 'Nashik, Maharashtra' },
  { id: 4, name: 'Gurpreet Transport', email: 'transport@demo.com', password: 'transport123', role: 'transport_provider', phone: '+91 76543 33333', location: 'Ludhiana, Punjab' },
  { id: 5, name: 'Ravi Traders', email: 'buyer@demo.com', password: 'buyer123', role: 'buyer', phone: '+91 65432 44444', location: 'Mumbai' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('agri_user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch {}
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password)
    if (found) {
      const { password: _, ...safeUser } = found
      setUser(safeUser)
      localStorage.setItem('agri_user', JSON.stringify(safeUser))
      return { success: true, user: safeUser }
    }
    // Check registered users from localStorage
    const registered = JSON.parse(localStorage.getItem('agri_registered_users') || '[]')
    const regFound = registered.find(u => u.email === email && u.password === password)
    if (regFound) {
      const { password: _, ...safeUser } = regFound
      setUser(safeUser)
      localStorage.setItem('agri_user', JSON.stringify(safeUser))
      return { success: true, user: safeUser }
    }
    return { success: false, error: 'Invalid email or password' }
  }

  const register = (userData) => {
    const existing = DEMO_USERS.find(u => u.email === userData.email)
    const registered = JSON.parse(localStorage.getItem('agri_registered_users') || '[]')
    const existingReg = registered.find(u => u.email === userData.email)
    if (existing || existingReg) {
      return { success: false, error: 'Email already registered' }
    }
    const newUser = { ...userData, id: Date.now(), createdAt: new Date().toISOString() }
    registered.push(newUser)
    localStorage.setItem('agri_registered_users', JSON.stringify(registered))
    const { password: _, ...safeUser } = newUser
    setUser(safeUser)
    localStorage.setItem('agri_user', JSON.stringify(safeUser))
    return { success: true, user: safeUser }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('agri_user')
  }

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates }
    setUser(updated)
    localStorage.setItem('agri_user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
