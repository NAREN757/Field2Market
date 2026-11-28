// localStorage-based data service layer
// Ready for Spring Boot API integration - replace fetch calls to swap

const KEYS = {
  CROPS: 'agri_crops',
  STORAGE_BOOKINGS: 'agri_storage_bookings',
  TRANSPORT_BOOKINGS: 'agri_transport_bookings',
  ENQUIRIES: 'agri_enquiries',
  NOTIFICATIONS: 'agri_notifications',
}

import { mockCrops, mockStorageBookings, mockTransportBookings, mockEnquiries, mockNotifications } from '../data/mockData'

function getStore(key, defaults) {
  const stored = localStorage.getItem(key)
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(defaults))
    return defaults
  }
  return JSON.parse(stored)
}

function setStore(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

// Crops
export const cropService = {
  getAll: () => getStore(KEYS.CROPS, mockCrops),
  getByFarmer: (farmerId) => getStore(KEYS.CROPS, mockCrops).filter(c => c.farmerId === farmerId),
  getById: (id) => getStore(KEYS.CROPS, mockCrops).find(c => c.id === id),
  create: (crop) => {
    const crops = getStore(KEYS.CROPS, mockCrops)
    const newCrop = { ...crop, id: Date.now(), createdAt: new Date().toISOString().split('T')[0] }
    setStore(KEYS.CROPS, [...crops, newCrop])
    return newCrop
  },
  update: (id, updates) => {
    const crops = getStore(KEYS.CROPS, mockCrops).map(c => c.id === id ? { ...c, ...updates } : c)
    setStore(KEYS.CROPS, crops)
    return crops.find(c => c.id === id)
  },
  delete: (id) => {
    const crops = getStore(KEYS.CROPS, mockCrops).filter(c => c.id !== id)
    setStore(KEYS.CROPS, crops)
  },
}

// Storage bookings
export const storageService = {
  getAll: () => getStore(KEYS.STORAGE_BOOKINGS, mockStorageBookings),
  getByFarmer: (farmerId) => getStore(KEYS.STORAGE_BOOKINGS, mockStorageBookings).filter(b => b.farmerId === farmerId),
  getByWarehouse: (warehouseId) => getStore(KEYS.STORAGE_BOOKINGS, mockStorageBookings).filter(b => b.warehouseId === warehouseId),
  create: (booking) => {
    const bookings = getStore(KEYS.STORAGE_BOOKINGS, mockStorageBookings)
    const newBooking = {
      ...booking,
      id: Date.now(),
      bookingRef: `SB-${new Date().getFullYear()}-${String(bookings.length + 10).padStart(3, '0')}`,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    }
    setStore(KEYS.STORAGE_BOOKINGS, [...bookings, newBooking])
    return newBooking
  },
  update: (id, updates) => {
    const bookings = getStore(KEYS.STORAGE_BOOKINGS, mockStorageBookings).map(b => b.id === id ? { ...b, ...updates } : b)
    setStore(KEYS.STORAGE_BOOKINGS, bookings)
  },
}

// Transport bookings
export const transportService = {
  getAll: () => getStore(KEYS.TRANSPORT_BOOKINGS, mockTransportBookings),
  getByFarmer: (farmerId) => getStore(KEYS.TRANSPORT_BOOKINGS, mockTransportBookings).filter(b => b.farmerId === farmerId),
  getByProvider: (providerId) => getStore(KEYS.TRANSPORT_BOOKINGS, mockTransportBookings).filter(b => b.providerId === providerId),
  create: (booking) => {
    const bookings = getStore(KEYS.TRANSPORT_BOOKINGS, mockTransportBookings)
    const newBooking = {
      ...booking,
      id: Date.now(),
      bookingRef: `TB-${new Date().getFullYear()}-${String(bookings.length + 10).padStart(3, '0')}`,
      status: 'requested',
      statusHistory: [{ status: 'requested', date: new Date().toISOString().split('T')[0], note: 'Booking requested' }],
      createdAt: new Date().toISOString().split('T')[0]
    }
    setStore(KEYS.TRANSPORT_BOOKINGS, [...bookings, newBooking])
    return newBooking
  },
  updateStatus: (id, status, note) => {
    const bookings = getStore(KEYS.TRANSPORT_BOOKINGS, mockTransportBookings).map(b => {
      if (b.id === id) {
        return {
          ...b,
          status,
          statusHistory: [...(b.statusHistory || []), { status, date: new Date().toISOString().split('T')[0], note }]
        }
      }
      return b
    })
    setStore(KEYS.TRANSPORT_BOOKINGS, bookings)
  },
}

// Enquiries
export const enquiryService = {
  getAll: () => getStore(KEYS.ENQUIRIES, mockEnquiries),
  getByFarmer: (farmerId) => getStore(KEYS.ENQUIRIES, mockEnquiries).filter(e => e.farmerId === farmerId),
  getByBuyer: (buyerId) => getStore(KEYS.ENQUIRIES, mockEnquiries).filter(e => e.buyerId === buyerId),
  create: (enquiry) => {
    const enquiries = getStore(KEYS.ENQUIRIES, mockEnquiries)
    const newEnquiry = { ...enquiry, id: Date.now(), status: 'pending', createdAt: new Date().toISOString().split('T')[0] }
    setStore(KEYS.ENQUIRIES, [...enquiries, newEnquiry])
    return newEnquiry
  },
  update: (id, updates) => {
    const enquiries = getStore(KEYS.ENQUIRIES, mockEnquiries).map(e => e.id === id ? { ...e, ...updates } : e)
    setStore(KEYS.ENQUIRIES, enquiries)
  },
}

// Notifications
export const notificationService = {
  getByUser: (userId) => getStore(KEYS.NOTIFICATIONS, mockNotifications),
  markRead: (id) => {
    const notifications = getStore(KEYS.NOTIFICATIONS, mockNotifications).map(n => n.id === id ? { ...n, isRead: true } : n)
    setStore(KEYS.NOTIFICATIONS, notifications)
  },
  markAllRead: () => {
    const notifications = getStore(KEYS.NOTIFICATIONS, mockNotifications).map(n => ({ ...n, isRead: true }))
    setStore(KEYS.NOTIFICATIONS, notifications)
  },
  add: (notification) => {
    const notifications = getStore(KEYS.NOTIFICATIONS, mockNotifications)
    const newNotif = { ...notification, id: Date.now(), isRead: false, createdAt: new Date().toISOString() }
    setStore(KEYS.NOTIFICATIONS, [newNotif, ...notifications])
  },
}
