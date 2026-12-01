import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Leaf, LayoutDashboard, Wheat, Warehouse, Truck, TrendingUp,
  ShoppingCart, Bell, Settings, LogOut, ChevronLeft, ChevronRight,
  Users, BarChart2, Package, FileText, Home, Menu, X
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { notificationService } from '../services/dataService'
import LanguageSwitcher from './LanguageSwitcher'

const farmerLinks = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/farmer/dashboard' },
  { key: 'myCrops', label: 'My Crops', icon: Wheat, path: '/farmer/crops' },
  { key: 'storageBookings', label: 'Storage Bookings', icon: Warehouse, path: '/farmer/storage' },
  { key: 'transportBookings', label: 'Transport Bookings', icon: Truck, path: '/farmer/transport' },
  { key: 'marketPrices', label: 'Market Prices', icon: TrendingUp, path: '/market-prices' },
  { key: 'enquiries', label: 'Enquiries', icon: FileText, path: '/farmer/enquiries' },
  { key: 'notifications', label: 'Notifications', icon: Bell, path: '/farmer/notifications' },
]

const buyerLinks = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/buyer/dashboard' },
  { key: 'browseCrops', label: 'Browse Crops', icon: Wheat, path: '/buyer/crops' },
  { key: 'myEnquiries', label: 'My Enquiries', icon: FileText, path: '/buyer/enquiries' },
  { key: 'purchaseOrders', label: 'Purchase Orders', icon: ShoppingCart, path: '/buyer/orders' },
  { key: 'marketPrices', label: 'Market Prices', icon: TrendingUp, path: '/market-prices' },
  { key: 'notifications', label: 'Notifications', icon: Bell, path: '/buyer/notifications' },
]

const warehouseLinks = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/warehouse/dashboard' },
  { key: 'myWarehouses', label: 'My Warehouses', icon: Warehouse, path: '/warehouse/facilities' },
  { key: 'bookingRequests', label: 'Booking Requests', icon: FileText, path: '/warehouse/bookings' },
  { key: 'notifications', label: 'Notifications', icon: Bell, path: '/warehouse/notifications' },
]

const transportLinks = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/transport/dashboard' },
  { key: 'myVehicles', label: 'My Vehicles', icon: Truck, path: '/transport/vehicles' },
  { key: 'transportRequests', label: 'Transport Requests', icon: Package, path: '/transport/requests' },
  { key: 'activeDeliveries', label: 'Active Deliveries', icon: TrendingUp, path: '/transport/deliveries' },
  { key: 'notifications', label: 'Notifications', icon: Bell, path: '/transport/notifications' },
]

const adminLinks = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
  { key: 'users', label: 'Users', icon: Users, path: '/admin/users' },
  { key: 'cropListings', label: 'Crop Listings', icon: Wheat, path: '/admin/crops' },
  { key: 'warehouses', label: 'Warehouses', icon: Warehouse, path: '/admin/warehouses' },
  { key: 'transports', label: 'Transports', icon: Truck, path: '/admin/transports' },
  { key: 'analytics', label: 'Analytics', icon: BarChart2, path: '/admin/analytics' },
]

function getLinks(role) {
  const map = { farmer: farmerLinks, buyer: buyerLinks, warehouse_owner: warehouseLinks, transport_provider: transportLinks, admin: adminLinks }
  return map[role] || []
}

export default function Sidebar({ role }) {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = getLinks(role)
  const notifications = user ? notificationService.getByUser(user.id) : []
  const unread = notifications.filter(n => !n.isRead).length

  const handleLogout = () => { logout(); navigate('/') }

  const isActive = (path) => location.pathname === path

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-2 p-4 border-b border-gray-100 ${collapsed ? 'justify-center' : ''}`}>
        <div className="p-1.5 bg-green-800 rounded-lg flex-shrink-0">
          <Leaf size={18} className="text-white" />
        </div>
        {!collapsed && <span className="font-bold text-green-800 text-lg">Field2Market</span>}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden ml-auto p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg"
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <div className="space-y-0.5">
          {links.map(link => {
            const Icon = link.icon
            const active = isActive(link.path)
            const isBell = link.icon === Bell
            const label = (t.sidebar && link.key && t.sidebar[link.key]) || link.label
            return (
              <Link key={link.path} to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`sidebar-link ${active ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`}
                title={collapsed ? label : ''}>
                <div className="relative flex-shrink-0">
                  <Icon size={18} />
                  {isBell && unread > 0 && (
                    <span className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center font-bold leading-none">
                      {unread > 9 ? '·' : unread}
                    </span>
                  )}
                </div>
                {!collapsed && <span>{label}</span>}
              </Link>
            )
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
          {!collapsed && (
            <div className="px-2">
              <LanguageSwitcher compact />
            </div>
          )}
          <Link to="/" onClick={() => setMobileOpen(false)} className={`sidebar-link ${collapsed ? 'justify-center' : ''}`} title={collapsed ? t.nav.backHome : ''}>
            <Home size={18} />
            {!collapsed && <span>{t.nav.backHome}</span>}
          </Link>
        </div>
      </nav>

      {/* User info */}
      {user && (
        <div className={`p-3 border-t border-gray-100 ${collapsed ? 'flex flex-col items-center' : ''}`}>
          {!collapsed && (
            <div className="flex items-center gap-2 px-2 py-2 mb-1">
              <div className="h-8 w-8 bg-green-800 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {user.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-gray-500 capitalize">{role?.replace('_', ' ')}</p>
              </div>
            </div>
          )}
          <button onClick={handleLogout}
            className={`sidebar-link text-red-600 hover:bg-red-50 w-full ${collapsed ? 'justify-center' : ''}`}
            title={collapsed ? 'Sign Out' : ''}>
            <LogOut size={18} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <div className={`hidden lg:flex flex-col bg-white border-r border-gray-100 h-screen sticky top-0 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
        <SidebarContent />
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 bg-white border border-gray-200 rounded-full p-1 shadow-sm hover:bg-gray-50 z-10">
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Mobile header bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-white border-b border-gray-100 h-14 flex items-center px-4 gap-3">
        <button onClick={() => setMobileOpen(true)} className="p-2 hover:bg-gray-100 rounded-lg">
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2 font-bold text-green-800">
          <Leaf size={16} className="text-green-800" />
          Field2Market
        </div>
        <div className="ml-auto">
          <LanguageSwitcher compact />
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-xl">
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  )
}
