import React from 'react'
import { Link } from 'react-router-dom'
import { Leaf, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-green-900 text-green-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <div className="p-1.5 bg-green-700 rounded-lg">
                <Leaf size={18} className="text-white" />
              </div>
              Field2Market
            </div>
            <p className="text-sm text-green-300 leading-relaxed mb-4">
              Connecting farmers to better markets. Reducing post-harvest losses through smart technology.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <button key={i} className="p-2 bg-green-800 rounded-lg hover:bg-green-700 transition-colors">
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[['Home', '/'], ['About', '/#about'], ['Services', '/#services'], ['How It Works', '/#how-it-works'], ['Market Prices', '/market-prices']].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-sm text-green-300 hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              {['Smart Storage Management', 'Transportation Booking', 'Market Price Info', 'Direct Buyer Connections', 'Crop Management'].map(s => (
                <li key={s}><span className="text-sm text-green-300">{s}</span></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div id="contact">
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-green-300">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-green-400" />
                Field2Market Technologies, 4th Floor, Agri Tower, Pune, Maharashtra 411001
              </li>
              <li className="flex items-center gap-2 text-sm text-green-300">
                <Phone size={15} className="text-green-400" />
                +91 20 1234 5678
              </li>
              <li className="flex items-center gap-2 text-sm text-green-300">
                <Mail size={15} className="text-green-400" />
                hello@field2market.in
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-green-400">© 2026 Field2Market Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-green-400">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
