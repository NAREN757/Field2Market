// Mock data for Field2Market platform

export const CROP_TYPES = [
  'Rice', 'Wheat', 'Maize', 'Tomato', 'Potato', 'Onion', 'Soybean',
  'Sugarcane', 'Cotton', 'Groundnut', 'Sunflower', 'Mango', 'Banana',
  'Chilli', 'Turmeric', 'Ginger', 'Garlic', 'Cabbage', 'Cauliflower', 'Brinjal'
]

export const MARKETS = [
  'Mumbai APMC', 'Delhi Azadpur', 'Chennai Koyambedu', 'Kolkata Koley',
  'Pune Market Yard', 'Ahmedabad APMC', 'Bangalore KR Market', 'Hyderabad Gaddiannaram'
]

export const mockCrops = [
  {
    id: 1, farmerId: 2, name: 'Wheat', variety: 'HD-2967', quantity: 500, unit: 'quintals',
    expectedPrice: 2250, harvestDate: '2026-11-15', availableFrom: '2026-11-20',
    location: 'Punjab, Ludhiana', status: 'available', description: 'High-quality wheat, well dried and sorted.',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80',
    createdAt: '2026-11-01'
  },
  {
    id: 2, farmerId: 2, name: 'Rice', variety: 'Basmati 1121', quantity: 300, unit: 'quintals',
    expectedPrice: 4500, harvestDate: '2026-11-10', availableFrom: '2026-11-15',
    location: 'Haryana, Karnal', status: 'available', description: 'Premium Basmati rice, long grain variety.',
    imageUrl: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9b35e?w=400&q=80',
    createdAt: '2026-11-02'
  },
  {
    id: 3, farmerId: 2, name: 'Tomato', variety: 'Hybrid F1', quantity: 80, unit: 'quintals',
    expectedPrice: 1800, harvestDate: '2026-11-25', availableFrom: '2026-11-25',
    location: 'Maharashtra, Nashik', status: 'upcoming', description: 'Fresh tomatoes, good shelf life.',
    imageUrl: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&q=80',
    createdAt: '2026-11-05'
  },
  {
    id: 4, farmerId: 5, name: 'Potato', variety: 'Kufri Jyoti', quantity: 200, unit: 'quintals',
    expectedPrice: 1200, harvestDate: '2026-10-30', availableFrom: '2026-11-05',
    location: 'UP, Agra', status: 'available', description: 'Good size potatoes, suitable for processing.',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&q=80',
    createdAt: '2026-10-20'
  },
  {
    id: 5, farmerId: 5, name: 'Onion', variety: 'Nasik Red', quantity: 150, unit: 'quintals',
    expectedPrice: 2000, harvestDate: '2026-11-01', availableFrom: '2026-11-08',
    location: 'Maharashtra, Nasik', status: 'available', description: 'Red onions, well cured.',
    imageUrl: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=400&q=80',
    createdAt: '2026-10-25'
  },
]

export const mockWarehouses = [
  {
    id: 1, ownerId: 3, name: 'GreenStore Warehouse A', location: 'Ludhiana, Punjab',
    address: 'NH-1, Khanna Road, Ludhiana, Punjab 141001',
    totalCapacity: 5000, availableCapacity: 2200, pricePerDay: 8,
    storageType: 'Cold Storage', amenities: ['Temperature Control', 'Humidity Control', 'Fire Safety', 'CCTV'],
    contactName: 'Ramesh Kumar', contactPhone: '+91 98765 43210', contactEmail: 'ramesh@greenstore.in',
    status: 'active', rating: 4.5, reviewCount: 32,
    imageUrl: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&q=80',
    latitude: 30.9010, longitude: 75.8573
  },
  {
    id: 2, ownerId: 3, name: 'AgroVault Nashik', location: 'Nashik, Maharashtra',
    address: 'MIDC Phase 2, Satpur, Nashik, Maharashtra 422007',
    totalCapacity: 8000, availableCapacity: 3500, pricePerDay: 6,
    storageType: 'Dry Storage', amenities: ['Pest Control', 'Fire Safety', 'Weighbridge', '24/7 Security'],
    contactName: 'Suresh Patil', contactPhone: '+91 87654 32109', contactEmail: 'suresh@agrovault.in',
    status: 'active', rating: 4.2, reviewCount: 48,
    imageUrl: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=400&q=80',
    latitude: 19.9975, longitude: 73.7898
  },
  {
    id: 3, ownerId: 6, name: 'FreshKeep Bangalore', location: 'Bangalore, Karnataka',
    address: 'Anekal Road, Electronic City Phase 1, Bangalore 560100',
    totalCapacity: 3000, availableCapacity: 800, pricePerDay: 12,
    storageType: 'Cold Storage', amenities: ['Deep Freeze', 'Temperature Control', 'Loading Dock', 'CCTV'],
    contactName: 'Priya Nair', contactPhone: '+91 76543 21098', contactEmail: 'priya@freshkeep.in',
    status: 'active', rating: 4.8, reviewCount: 61,
    imageUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80',
    latitude: 12.8399, longitude: 77.6770
  },
  {
    id: 4, ownerId: 6, name: 'HarvestSafe Delhi', location: 'Delhi',
    address: 'NH-48, Dwarka, New Delhi 110077',
    totalCapacity: 10000, availableCapacity: 4200, pricePerDay: 7,
    storageType: 'Multi-Commodity', amenities: ['Loading Dock', 'Weighbridge', 'Lab Testing', 'Insurance'],
    contactName: 'Vikas Sharma', contactPhone: '+91 65432 10987', contactEmail: 'vikas@harvestsafe.in',
    status: 'active', rating: 4.3, reviewCount: 85,
    imageUrl: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&q=80',
    latitude: 28.5921, longitude: 77.0460
  },
]

export const mockVehicles = [
  {
    id: 1, providerId: 4, vehicleNumber: 'PB-10-AB-1234', vehicleType: 'Truck',
    capacity: 10, unit: 'tonnes', pricePerKm: 45, driverName: 'Gurpreet Singh',
    driverPhone: '+91 98001 12345', isAvailable: true, location: 'Ludhiana, Punjab',
    description: 'Well-maintained Tata LPT 1109 truck, suitable for long hauls.',
    amenities: ['GPS Tracking', 'Covered Body', 'Tie-down Hooks'],
    imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&q=80'
  },
  {
    id: 2, providerId: 4, vehicleNumber: 'MH-12-CD-5678', vehicleType: 'Mini Truck',
    capacity: 3, unit: 'tonnes', pricePerKm: 25, driverName: 'Ramesh Shetty',
    driverPhone: '+91 97002 23456', isAvailable: true, location: 'Pune, Maharashtra',
    description: 'Ashok Leyland DOST mini truck, great for shorter distances.',
    amenities: ['GPS Tracking', 'Covered Body'],
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80'
  },
  {
    id: 3, providerId: 7, vehicleNumber: 'KA-01-EF-9012', vehicleType: 'Refrigerated Truck',
    capacity: 8, unit: 'tonnes', pricePerKm: 65, driverName: 'Anand Kumar',
    driverPhone: '+91 96003 34567', isAvailable: false, location: 'Bangalore, Karnataka',
    description: 'Refrigerated truck maintaining 2-8°C, ideal for perishables.',
    amenities: ['Temperature Control', 'GPS Tracking', 'Insulated Body'],
    imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&q=80'
  },
  {
    id: 4, providerId: 7, vehicleNumber: 'DL-02-GH-3456', vehicleType: 'Truck',
    capacity: 15, unit: 'tonnes', pricePerKm: 55, driverName: 'Mohit Jain',
    driverPhone: '+91 95004 45678', isAvailable: true, location: 'Delhi',
    description: 'Heavy-duty Eicher Pro truck, can handle bulk cargo.',
    amenities: ['GPS Tracking', 'Covered Body', 'Weighbridge Compatible'],
    imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&q=80'
  },
]

export const mockStorageBookings = [
  {
    id: 1, farmerId: 2, warehouseId: 1, warehouseName: 'GreenStore Warehouse A',
    cropType: 'Wheat', quantity: 100, duration: 30, arrivalDate: '2026-11-20',
    status: 'confirmed', totalCost: 24000, createdAt: '2026-11-10', bookingRef: 'SB-2026-001'
  },
  {
    id: 2, farmerId: 2, warehouseId: 2, warehouseName: 'AgroVault Nashik',
    cropType: 'Rice', quantity: 50, duration: 60, arrivalDate: '2026-11-15',
    status: 'active', totalCost: 18000, createdAt: '2026-11-05', bookingRef: 'SB-2026-002'
  },
  {
    id: 3, farmerId: 5, warehouseId: 3, warehouseName: 'FreshKeep Bangalore',
    cropType: 'Tomato', quantity: 30, duration: 15, arrivalDate: '2026-11-25',
    status: 'pending', totalCost: 5400, createdAt: '2026-11-20', bookingRef: 'SB-2026-003'
  },
]

export const mockTransportBookings = [
  {
    id: 1, farmerId: 2, vehicleId: 1, driverName: 'Gurpreet Singh', vehicleNumber: 'PB-10-AB-1234',
    pickupLocation: 'Ludhiana, Punjab', destination: 'Mumbai APMC, Maharashtra',
    cropType: 'Wheat', quantity: 100, pickupDate: '2026-11-22', distance: 1400,
    totalCost: 63000, status: 'in_transit', createdAt: '2026-11-15', bookingRef: 'TB-2026-001',
    statusHistory: [
      { status: 'requested', date: '2026-11-15', note: 'Booking requested' },
      { status: 'confirmed', date: '2026-11-16', note: 'Driver confirmed' },
      { status: 'picked_up', date: '2026-11-22', note: 'Cargo picked up from farm' },
      { status: 'in_transit', date: '2026-11-23', note: 'En route to Mumbai' },
    ]
  },
  {
    id: 2, farmerId: 2, vehicleId: 2, driverName: 'Ramesh Shetty', vehicleNumber: 'MH-12-CD-5678',
    pickupLocation: 'Nashik, Maharashtra', destination: 'Pune Market Yard, Maharashtra',
    cropType: 'Onion', quantity: 50, pickupDate: '2026-11-18', distance: 210,
    totalCost: 5250, status: 'delivered', createdAt: '2026-11-12', bookingRef: 'TB-2026-002',
    statusHistory: [
      { status: 'requested', date: '2026-11-12', note: 'Booking requested' },
      { status: 'confirmed', date: '2026-11-13', note: 'Driver confirmed' },
      { status: 'picked_up', date: '2026-11-18', note: 'Cargo picked up' },
      { status: 'in_transit', date: '2026-11-18', note: 'En route to Pune' },
      { status: 'delivered', date: '2026-11-19', note: 'Delivered successfully' },
    ]
  },
]

export const mockMarketPrices = [
  { id: 1, crop: 'Rice', market: 'Mumbai APMC', min: 3800, max: 4800, avg: 4200, unit: '₹/quintal', demand: 'High', trend: 'up', lastUpdated: '2026-11-28' },
  { id: 2, crop: 'Wheat', market: 'Delhi Azadpur', min: 2000, max: 2500, avg: 2250, unit: '₹/quintal', demand: 'Medium', trend: 'stable', lastUpdated: '2026-11-28' },
  { id: 3, crop: 'Tomato', market: 'Chennai Koyambedu', min: 1200, max: 2400, avg: 1800, unit: '₹/quintal', demand: 'High', trend: 'up', lastUpdated: '2026-11-28' },
  { id: 4, crop: 'Potato', market: 'Kolkata Koley', min: 800, max: 1600, avg: 1200, unit: '₹/quintal', demand: 'Medium', trend: 'down', lastUpdated: '2026-11-28' },
  { id: 5, crop: 'Onion', market: 'Pune Market Yard', min: 1500, max: 2500, avg: 2000, unit: '₹/quintal', demand: 'High', trend: 'up', lastUpdated: '2026-11-28' },
  { id: 6, crop: 'Maize', market: 'Ahmedabad APMC', min: 1700, max: 2200, avg: 1950, unit: '₹/quintal', demand: 'Low', trend: 'stable', lastUpdated: '2026-11-28' },
  { id: 7, crop: 'Soybean', market: 'Bangalore KR Market', min: 4200, max: 5000, avg: 4600, unit: '₹/quintal', demand: 'High', trend: 'up', lastUpdated: '2026-11-28' },
  { id: 8, crop: 'Groundnut', market: 'Hyderabad Gaddiannaram', min: 5500, max: 6500, avg: 6000, unit: '₹/quintal', demand: 'Medium', trend: 'stable', lastUpdated: '2026-11-28' },
  { id: 9, crop: 'Cotton', market: 'Delhi Azadpur', min: 6000, max: 7200, avg: 6600, unit: '₹/quintal', demand: 'High', trend: 'up', lastUpdated: '2026-11-28' },
  { id: 10, crop: 'Sugarcane', market: 'Mumbai APMC', min: 290, max: 350, avg: 310, unit: '₹/quintal', demand: 'Medium', trend: 'stable', lastUpdated: '2026-11-28' },
]

export const mockPriceTrend = [
  { month: 'Jun', wheat: 2100, rice: 3900, tomato: 2200, onion: 1800 },
  { month: 'Jul', wheat: 2150, rice: 4000, tomato: 1900, onion: 1600 },
  { month: 'Aug', wheat: 2200, rice: 4100, tomato: 1600, onion: 1700 },
  { month: 'Sep', wheat: 2180, rice: 4200, tomato: 1400, onion: 1900 },
  { month: 'Oct', wheat: 2220, rice: 4150, tomato: 1700, onion: 2100 },
  { month: 'Nov', wheat: 2250, rice: 4200, tomato: 1800, onion: 2000 },
]

export const mockEnquiries = [
  {
    id: 1, buyerId: 8, farmerId: 2, cropId: 1, cropName: 'Wheat',
    quantity: 100, offeredPrice: 2200, message: 'Looking for high quality wheat for flour mill. Can offer prompt payment.',
    status: 'pending', createdAt: '2026-11-25',
    buyerName: 'Ravi Traders', buyerLocation: 'Mumbai'
  },
  {
    id: 2, buyerId: 9, farmerId: 2, cropId: 2, cropName: 'Rice',
    quantity: 50, offeredPrice: 4400, message: 'Need Basmati rice for export. Quality certificate required.',
    status: 'accepted', createdAt: '2026-11-20',
    buyerName: 'AgroExport Ltd', buyerLocation: 'Delhi'
  },
]

export const mockNotifications = [
  { id: 1, type: 'enquiry', message: 'New purchase enquiry from Ravi Traders for 100 quintals of Wheat.', isRead: false, createdAt: '2026-11-25T10:30:00' },
  { id: 2, type: 'booking', message: 'Your storage booking at GreenStore Warehouse A is confirmed.', isRead: false, createdAt: '2026-11-16T14:00:00' },
  { id: 3, type: 'transport', message: 'Your shipment TB-2026-001 is now in transit.', isRead: true, createdAt: '2026-11-23T09:15:00' },
  { id: 4, type: 'price', message: 'Wheat prices at Mumbai APMC increased by 5% today.', isRead: true, createdAt: '2026-11-24T08:00:00' },
  { id: 5, type: 'system', message: 'Welcome to Field2Market! Complete your profile to get better matches.', isRead: true, createdAt: '2026-11-01T10:00:00' },
]

export const mockMonthlySales = [
  { month: 'Jun', sales: 45000, quantity: 20 },
  { month: 'Jul', sales: 62000, quantity: 28 },
  { month: 'Aug', sales: 38000, quantity: 17 },
  { month: 'Sep', sales: 71000, quantity: 32 },
  { month: 'Oct', sales: 55000, quantity: 25 },
  { month: 'Nov', sales: 83000, quantity: 38 },
]

export const mockCropDistribution = [
  { name: 'Wheat', value: 500, color: '#f59e0b' },
  { name: 'Rice', value: 300, color: '#3b82f6' },
  { name: 'Tomato', value: 80, color: '#ef4444' },
]

export const mockAdminStats = {
  totalUsers: 1284,
  farmers: 856,
  buyers: 234,
  warehouseOwners: 112,
  transportProviders: 82,
  totalCrops: 3421,
  totalBookings: 892,
  activeTransports: 143,
  revenue: 4850000,
}

export const mockUsers = [
  { id: 1, name: 'Admin User', email: 'admin@field2market.in', role: 'admin', status: 'active', joinDate: '2026-01-01' },
  { id: 2, name: 'Harjinder Singh', email: 'harjinder@example.com', role: 'farmer', status: 'active', joinDate: '2026-03-15', location: 'Ludhiana, Punjab' },
  { id: 3, name: 'Suresh Patil', email: 'suresh@example.com', role: 'warehouse_owner', status: 'active', joinDate: '2026-04-10', location: 'Nashik, Maharashtra' },
  { id: 4, name: 'Gurpreet Transport', email: 'gurpreet@example.com', role: 'transport_provider', status: 'active', joinDate: '2026-05-20', location: 'Ludhiana, Punjab' },
  { id: 5, name: 'Vinod Kumar', email: 'vinod@example.com', role: 'farmer', status: 'active', joinDate: '2026-06-01', location: 'Agra, UP' },
  { id: 6, name: 'Priya Nair', email: 'priya@example.com', role: 'warehouse_owner', status: 'active', joinDate: '2026-06-15', location: 'Bangalore, Karnataka' },
  { id: 7, name: 'Anand Logistics', email: 'anand@example.com', role: 'transport_provider', status: 'pending', joinDate: '2026-07-01', location: 'Bangalore, Karnataka' },
  { id: 8, name: 'Ravi Traders', email: 'ravi@example.com', role: 'buyer', status: 'active', joinDate: '2026-07-10', location: 'Mumbai' },
  { id: 9, name: 'AgroExport Ltd', email: 'agroexport@example.com', role: 'buyer', status: 'active', joinDate: '2026-08-05', location: 'Delhi' },
]

export const mockTestimonials = [
  {
    id: 1, name: 'Harjinder Singh', role: 'Wheat Farmer', location: 'Punjab',
    avatar: 'HS', text: 'Field2Market helped me find buyers directly without middlemen. I got 18% more for my wheat this season. The storage booking feature saved my crop during heavy rains.',
    rating: 5
  },
  {
    id: 2, name: 'Priya Desai', role: 'Vegetable Farmer', location: 'Maharashtra',
    avatar: 'PD', text: 'The market price information feature is a game-changer. I now know exactly when to sell my tomatoes for the best price. Highly recommend!',
    rating: 5
  },
  {
    id: 3, name: 'Ravi Kumar Traders', role: 'Buyer', location: 'Mumbai',
    avatar: 'RK', text: 'As a buyer, finding quality produce directly from farmers at fair prices was always a challenge. Field2Market solved this completely.',
    rating: 4
  },
]

export const mockRecentActivity = [
  { id: 1, type: 'booking', desc: 'New storage booking at GreenStore Warehouse', time: '2 hours ago', icon: 'warehouse' },
  { id: 2, type: 'transport', desc: 'Transport request confirmed for TB-2026-001', time: '4 hours ago', icon: 'truck' },
  { id: 3, type: 'crop', desc: 'New crop listing: 200 quintals of Potato by Vinod Kumar', time: '6 hours ago', icon: 'wheat' },
  { id: 4, type: 'user', desc: 'New user registration: AgroExport Ltd (Buyer)', time: '1 day ago', icon: 'user' },
  { id: 5, type: 'price', desc: 'Market price alert: Onion prices up 15% at Nashik', time: '1 day ago', icon: 'trending' },
]

export const mockPurchaseRequests = [
  {
    id: 1, buyerId: 8, cropName: 'Wheat', farmerName: 'Harjinder Singh', quantity: 100,
    offeredPrice: 2200, totalValue: 220000, status: 'pending', createdAt: '2026-11-25', location: 'Punjab'
  },
  {
    id: 2, buyerId: 8, cropName: 'Rice', farmerName: 'Vinod Kumar', quantity: 50,
    offeredPrice: 4400, totalValue: 220000, status: 'accepted', createdAt: '2026-11-20', location: 'Haryana'
  },
  {
    id: 3, buyerId: 8, cropName: 'Onion', farmerName: 'Suresh More', quantity: 80,
    offeredPrice: 1900, totalValue: 152000, status: 'completed', createdAt: '2026-11-10', location: 'Maharashtra'
  },
]
