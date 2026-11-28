import React, { useState } from 'react'
import { Search, TrendingUp, TrendingDown, Minus, ArrowUpRight, Info } from 'lucide-react'
import PublicLayout from '../layouts/PublicLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { mockMarketPrices, mockPriceTrend, MARKETS } from '../data/mockData'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'

function trendIcon(t) {
  if (t === 'up') return <TrendingUp size={14} className="text-green-600" />
  if (t === 'down') return <TrendingDown size={14} className="text-red-500" />
  return <Minus size={14} className="text-gray-400" />
}

function demandColor(d) {
  return { High: 'badge-green', Medium: 'badge-yellow', Low: 'badge-red' }[d] || 'badge-gray'
}

export default function MarketPrices() {
  const { user } = useAuth()
  const [search, setSearch] = useState('')
  const [filterMarket, setFilterMarket] = useState('all')
  const [filterDemand, setFilterDemand] = useState('all')
  const [view, setView] = useState('table')

  const filtered = mockMarketPrices.filter(p => {
    const matchSearch = !search || p.crop.toLowerCase().includes(search.toLowerCase())
    const matchMarket = filterMarket === 'all' || p.market === filterMarket
    const matchDemand = filterDemand === 'all' || p.demand === filterDemand
    return matchSearch && matchMarket && matchDemand
  })

  const Layout = user ? DashboardLayout : PublicLayout

  return (
    <Layout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Market Price Information</h1>
          <p className="text-sm text-gray-500 mt-0.5">Sample market data for demonstration purposes. Not live market data.</p>
        </div>

        {/* Sample data notice */}
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-2 text-sm">
          <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
          <span className="text-blue-800">The prices below are <strong>sample data</strong> for demonstration. For actual market prices, refer to official AgMarkNet or state APMC portals.</span>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search crop…" value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" />
          </div>
          <select value={filterMarket} onChange={e => setFilterMarket(e.target.value)} className="input-field sm:w-52">
            <option value="all">All Markets</option>
            {MARKETS.map(m => <option key={m}>{m}</option>)}
          </select>
          <select value={filterDemand} onChange={e => setFilterDemand(e.target.value)} className="input-field sm:w-36">
            <option value="all">All Demand</option>
            {['High', 'Medium', 'Low'].map(d => <option key={d}>{d}</option>)}
          </select>
          <div className="flex border border-gray-200 rounded-lg overflow-hidden">
            <button onClick={() => setView('table')} className={`px-4 py-2 text-sm font-medium transition-colors ${view === 'table' ? 'bg-green-800 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Table</button>
            <button onClick={() => setView('chart')} className={`px-4 py-2 text-sm font-medium transition-colors ${view === 'chart' ? 'bg-green-800 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>Charts</button>
          </div>
        </div>

        {view === 'table' ? (
          <div className="card overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-100 bg-gray-50">
                  <tr>
                    {['Crop', 'Market', 'Min Price', 'Max Price', 'Avg Price', 'Trend', 'Demand', 'Updated'].map(h => (
                      <th key={h} className="table-header">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} className="table-row">
                      <td className="table-cell font-semibold text-gray-900">{p.crop}</td>
                      <td className="table-cell text-gray-500 text-xs">{p.market}</td>
                      <td className="table-cell">₹{p.min.toLocaleString()}</td>
                      <td className="table-cell">₹{p.max.toLocaleString()}</td>
                      <td className="table-cell font-semibold text-green-700">₹{p.avg.toLocaleString()}</td>
                      <td className="table-cell">{trendIcon(p.trend)}</td>
                      <td className="table-cell"><span className={demandColor(p.demand)}>{p.demand}</span></td>
                      <td className="table-cell text-gray-400 text-xs">{p.lastUpdated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="text-center py-12 text-gray-400 text-sm">No results found for your search.</div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Price trend line chart */}
            <div className="card">
              <h2 className="font-semibold text-gray-900 mb-4">Price Trends (Jun–Nov 2026) <span className="badge-green ml-2">Sample Data</span></h2>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={mockPriceTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v}`} />
                  <Tooltip formatter={(v, name) => [`₹${v}`, name.charAt(0).toUpperCase() + name.slice(1)]} />
                  <Legend />
                  <Line type="monotone" dataKey="wheat" stroke="#f59e0b" strokeWidth={2} dot={false} name="Wheat" />
                  <Line type="monotone" dataKey="rice" stroke="#3b82f6" strokeWidth={2} dot={false} name="Rice" />
                  <Line type="monotone" dataKey="tomato" stroke="#ef4444" strokeWidth={2} dot={false} name="Tomato" />
                  <Line type="monotone" dataKey="onion" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Onion" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Price comparison bar chart */}
            <div className="card">
              <h2 className="font-semibold text-gray-900 mb-4">Price Comparison by Crop</h2>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={filtered.slice(0, 8)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="crop" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${v}`} />
                  <Tooltip formatter={v => `₹${v.toLocaleString()}`} />
                  <Legend />
                  <Bar dataKey="min" fill="#bbf7d0" name="Min" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="avg" fill="#166534" name="Avg" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="max" fill="#15803d" name="Max" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-4 text-center">Last updated: {mockMarketPrices[0]?.lastUpdated} • Data is for demonstration purposes only</p>
      </div>
    </Layout>
  )
}
