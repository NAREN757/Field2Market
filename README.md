# Field2Market.

**Smart Farmer-to-Market Platform** — a React + Vite web application connecting farmers, buyers, warehouse owners, transport providers, and administrators in an agricultural supply-chain marketplace.

Live site (GitHub Pages): `https://naren757.github.io/Field2Market/`

## Tech Stack

- **Framework:** React 18 + Vite 6
- **Routing:** React Router v6 (`BrowserRouter`)
- **Styling:** Tailwind CSS 3 + PostCSS + Autoprefixer
- **Charts & Icons:** Recharts, Lucide React
- **Deployment:** GitHub Actions → GitHub Pages

## Project Structure

```text
Field2Market/
├── .github/
│   └── workflows/
│       └── deploy.yml            # GitHub Pages build & deploy workflow
├── public/
│   ├── favicon.svg               # App icon
│   └── images/
│       └── farmers-field.jpg     # Hero / auth background image
├── src/
│   ├── components/               # Reusable UI components
│   │   ├── Footer.jsx
│   │   ├── LanguageSwitcher.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   └── Toast.jsx
│   ├── context/                  # React Context providers
│   │   ├── AuthContext.jsx       # Authentication & role-based access state
│   │   └── LanguageContext.jsx   # Multi-language state
│   ├── data/                     # Static & localization data
│   │   ├── mockData.js           # Seed/mock data for crops, markets, storage, transport
│   │   └── translations.js       # UI translation strings
│   ├── layouts/                  # Page layout wrappers
│   │   ├── DashboardLayout.jsx   # Authenticated role-based dashboard shell
│   │   └── PublicLayout.jsx      # Public marketing/info page shell
│   ├── pages/                    # Route-level pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── Profile.jsx
│   │   ├── MarketPrices.jsx
│   │   ├── StorageFacilities.jsx
│   │   ├── TransportBooking.jsx
│   │   ├── NotificationsPage.jsx
│   │   ├── FarmerDashboard.jsx
│   │   ├── CropManagement.jsx
│   │   ├── StorageBookings.jsx
│   │   ├── TransportBookings.jsx
│   │   ├── FarmerEnquiries.jsx
│   │   ├── BuyerDashboard.jsx
│   │   ├── WarehouseDashboard.jsx
│   │   ├── TransportDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── services/
│   │   └── dataService.js        # Client-side data access & persistence helpers
│   ├── App.jsx                   # Route definitions & role-protected routing
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles & Tailwind directives
├── index.html                    # HTML entry point
├── package.json                  # Dependencies and npm scripts
├── postcss.config.js             # PostCSS configuration
├── tailwind.config.js            # Tailwind CSS configuration
└── vite.config.js                # Vite configuration (with GitHub Pages base path)
```

## User Roles & Routes

- **Public:** `/`, `/login`, `/register`, `/forgot-password`, `/market-prices`, `/storage-facilities`, `/transport-booking`
- **Farmer (`/farmer/*`):** Dashboard, Crop Management, Storage Bookings, Transport Bookings, Enquiries, Notifications
- **Buyer (`/buyer/*`):** Dashboard, Browse Crops, Enquiries, Orders, Notifications
- **Warehouse Owner (`/warehouse/*`):** Dashboard, Facilities, Bookings, Notifications
- **Transport Provider (`/transport/*`):** Dashboard, Vehicles, Requests, Deliveries, Notifications
- **Admin (`/admin/*`):** Dashboard, Users, Crops, Warehouses, Transports, Analytics
- **Shared Authenticated:** `/profile`

## Getting Started

### Prerequisites

- Node.js 18+ (Node 20 recommended)
- npm

### Local Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

## Deployment

Pushes to `main` automatically trigger `.github/workflows/deploy.yml`, which builds the app with `GITHUB_ACTIONS=true` (setting Vite's `base` to `/Field2Market/`), copies `dist/index.html` to `dist/404.html` for SPA routing, and deploys `dist/` to GitHub Pages.
