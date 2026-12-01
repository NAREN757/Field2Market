import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LanguageProvider } from './context/LanguageContext'
import ToastContainer from './components/Toast'
import LoadingSpinner from './components/LoadingSpinner'

// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import FarmerDashboard from './pages/FarmerDashboard'
import CropManagement from './pages/CropManagement'
import StorageFacilities from './pages/StorageFacilities'
import StorageBookings from './pages/StorageBookings'
import TransportBooking from './pages/TransportBooking'
import TransportBookings from './pages/TransportBookings'
import MarketPrices from './pages/MarketPrices'
import FarmerEnquiries from './pages/FarmerEnquiries'
import NotificationsPage from './pages/NotificationsPage'
import BuyerDashboard from './pages/BuyerDashboard'
import WarehouseDashboard from './pages/WarehouseDashboard'
import TransportDashboard from './pages/TransportDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Profile from './pages/Profile'

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center"><LoadingSpinner size="lg" text="Loading Field2Market..." /></div>
  if (!user) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const fallback = {
      farmer: '/farmer/dashboard',
      buyer: '/buyer/dashboard',
      warehouse_owner: '/warehouse/dashboard',
      transport_provider: '/transport/dashboard',
      admin: '/admin/dashboard',
    }[user.role] || '/'
    return <Navigate to={fallback} replace />
  }
  return children
}

function ScrollToHash() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToHash />
        <ToastContainer />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/market-prices" element={<MarketPrices />} />
          <Route path="/storage-facilities" element={<StorageFacilities />} />
          <Route path="/transport-booking" element={<TransportBooking />} />

          {/* Profile */}
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Farmer routes */}
          <Route path="/farmer/dashboard" element={<ProtectedRoute allowedRoles={['farmer']}><FarmerDashboard /></ProtectedRoute>} />
          <Route path="/farmer/crops" element={<ProtectedRoute allowedRoles={['farmer']}><CropManagement /></ProtectedRoute>} />
          <Route path="/farmer/storage" element={<ProtectedRoute allowedRoles={['farmer']}><StorageBookings /></ProtectedRoute>} />
          <Route path="/farmer/transport" element={<ProtectedRoute allowedRoles={['farmer']}><TransportBookings /></ProtectedRoute>} />
          <Route path="/farmer/enquiries" element={<ProtectedRoute allowedRoles={['farmer']}><FarmerEnquiries /></ProtectedRoute>} />
          <Route path="/farmer/notifications" element={<ProtectedRoute allowedRoles={['farmer']}><NotificationsPage /></ProtectedRoute>} />

          {/* Buyer routes */}
          <Route path="/buyer/dashboard" element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard defaultTab="browse" /></ProtectedRoute>} />
          <Route path="/buyer/crops" element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard defaultTab="browse" /></ProtectedRoute>} />
          <Route path="/buyer/enquiries" element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard defaultTab="enquiries" /></ProtectedRoute>} />
          <Route path="/buyer/orders" element={<ProtectedRoute allowedRoles={['buyer']}><BuyerDashboard defaultTab="orders" /></ProtectedRoute>} />
          <Route path="/buyer/notifications" element={<ProtectedRoute allowedRoles={['buyer']}><NotificationsPage /></ProtectedRoute>} />

          {/* Warehouse Owner routes */}
          <Route path="/warehouse/dashboard" element={<ProtectedRoute allowedRoles={['warehouse_owner']}><WarehouseDashboard defaultTab="overview" /></ProtectedRoute>} />
          <Route path="/warehouse/facilities" element={<ProtectedRoute allowedRoles={['warehouse_owner']}><WarehouseDashboard defaultTab="overview" /></ProtectedRoute>} />
          <Route path="/warehouse/bookings" element={<ProtectedRoute allowedRoles={['warehouse_owner']}><WarehouseDashboard defaultTab="bookings" /></ProtectedRoute>} />
          <Route path="/warehouse/notifications" element={<ProtectedRoute allowedRoles={['warehouse_owner']}><NotificationsPage /></ProtectedRoute>} />

          {/* Transport Provider routes */}
          <Route path="/transport/dashboard" element={<ProtectedRoute allowedRoles={['transport_provider']}><TransportDashboard defaultTab="requests" /></ProtectedRoute>} />
          <Route path="/transport/vehicles" element={<ProtectedRoute allowedRoles={['transport_provider']}><TransportDashboard defaultTab="vehicles" /></ProtectedRoute>} />
          <Route path="/transport/requests" element={<ProtectedRoute allowedRoles={['transport_provider']}><TransportDashboard defaultTab="requests" /></ProtectedRoute>} />
          <Route path="/transport/deliveries" element={<ProtectedRoute allowedRoles={['transport_provider']}><TransportDashboard defaultTab="deliveries" /></ProtectedRoute>} />
          <Route path="/transport/notifications" element={<ProtectedRoute allowedRoles={['transport_provider']}><NotificationsPage /></ProtectedRoute>} />

          {/* Admin routes */}
          <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard defaultTab="overview" /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard defaultTab="users" /></ProtectedRoute>} />
          <Route path="/admin/crops" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard defaultTab="crops" /></ProtectedRoute>} />
          <Route path="/admin/warehouses" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard defaultTab="warehouses" /></ProtectedRoute>} />
          <Route path="/admin/transports" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard defaultTab="bookings" /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard defaultTab="overview" /></ProtectedRoute>} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </LanguageProvider>
  )
}
