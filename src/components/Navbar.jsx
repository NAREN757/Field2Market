import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, Leaf, Bell, ChevronDown, LogOut, User, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { notificationService } from '../services/dataService'
import LanguageSwitcher from './LanguageSwitcher'

function roleLabel(role) {
  const map = { farmer: 'Farmer', buyer: 'Buyer', warehouse_owner: 'Warehouse Owner', transport_provider: 'Transport Provider', admin: 'Admin' }
  return map[role] || role
}

function dashboardPath(role) {
  const map = { farmer: '/farmer/dashboard', buyer: '/buyer/dashboard', warehouse_owner: '/warehouse/dashboard', transport_provider: '/transport/dashboard', admin: '/admin/dashboard' }
  return map[role] || '/'
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const notifications = user ? notificationService.getByUser(user.id) : []
  const unread = notifications.filter(n => !n.isRead).length

  const navLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.about, href: '/#about' },
    { label: t.nav.services, href: '/#services' },
    { label: t.nav.howItWorks, href: '/#how-it-works' },
    { label: t.nav.contact, href: '/#contact' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/')
    setUserMenuOpen(false)
  }

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-800">
            <div className="p-1.5 bg-green-800 rounded-lg">
              <Leaf size={20} className="text-white" />
            </div>
            Field2Market
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center md:gap-4 lg:gap-6">
            {navLinks.map(link => (
              <Link key={link.href} to={link.href} className="text-sm font-medium text-gray-600 hover:text-green-800 transition-colors whitespace-nowrap">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <LanguageSwitcher compact />
            </div>
            {user ? (
              <>
                {/* Notifications */}
                <button onClick={() => navigate(dashboardPath(user.role) + '?tab=notifications')} className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell size={20} className="text-gray-600" />
                  {unread > 0 && (
                    <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-bold">
                      {unread > 9 ? '9+' : unread}
                    </span>
                  )}
                </button>

                {/* User menu */}
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="h-7 w-7 bg-green-800 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-700 hidden sm:block max-w-24 truncate">{user.name.split(' ')[0]}</span>
                    <ChevronDown size={14} className="text-gray-500" />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100 mb-1">
                        <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500">{roleLabel(user.role)}</p>
                      </div>
                      <button onClick={() => { navigate(dashboardPath(user.role)); setUserMenuOpen(false) }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <LayoutDashboard size={15} /> {t.nav.dashboard}
                      </button>
                      <button onClick={() => { navigate('/profile'); setUserMenuOpen(false) }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <User size={15} /> {t.nav.profile}
                      </button>
                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <button onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                          <LogOut size={15} /> {t.nav.signOut}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/login" className="text-sm font-medium text-gray-700 hover:text-green-800 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
                  {t.nav.login}
                </Link>
                <Link to="/register" className="btn-primary text-sm py-2 whitespace-nowrap">{t.nav.getStarted}</Link>
              </div>
            )}

            {/* Mobile toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-1">
          {navLinks.map(link => (
            <Link key={link.href} to={link.href} onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
              {link.label}
            </Link>
          ))}
          <div className="px-3 py-2">
            <LanguageSwitcher />
          </div>
          {!user && (
            <div className="flex gap-2 mt-2">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="flex-1 text-center text-sm font-medium border border-green-800 text-green-800 py-2 rounded-lg">
                {t.nav.login}
              </Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="flex-1 text-center text-sm font-medium bg-green-800 text-white py-2 rounded-lg">
                {t.nav.getStarted}
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
