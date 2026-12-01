import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Leaf, ArrowRight, Warehouse, Truck, TrendingUp,
  Star, Users, Package, ChevronDown, ArrowUpRight, Shield, Zap, Globe
} from 'lucide-react'
import PublicLayout from '../layouts/PublicLayout'
import { mockTestimonials } from '../data/mockData'
import { useLanguage } from '../context/LanguageContext'

const statMeta = [
  { key: 'farmers', value: '12,500+', icon: Users, color: 'text-green-700', bg: 'bg-green-100' },
  { key: 'storage', value: '340+', icon: Warehouse, color: 'text-blue-700', bg: 'bg-blue-100' },
  { key: 'transport', value: '890+', icon: Truck, color: 'text-orange-700', bg: 'bg-orange-100' },
  { key: 'deliveries', value: '56,000+', icon: Package, color: 'text-purple-700', bg: 'bg-purple-100' },
]

const serviceStyles = [
  { icon: Warehouse, color: 'bg-blue-50', iconBg: 'bg-blue-100', iconColor: 'text-blue-700' },
  { icon: Truck, color: 'bg-orange-50', iconBg: 'bg-orange-100', iconColor: 'text-orange-700' },
  { icon: TrendingUp, color: 'bg-purple-50', iconBg: 'bg-purple-100', iconColor: 'text-purple-700' },
  { icon: Users, color: 'bg-green-50', iconBg: 'bg-green-100', iconColor: 'text-green-700' },
]

const benefitIcons = [Shield, TrendingUp, Zap, Globe]

export default function Home() {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative min-h-[75vh] sm:min-h-[85vh] py-16 sm:py-0 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80')" }}
        />
        <div className="absolute inset-0 bg-green-900/70" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-800/60 border border-green-600/50 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Leaf size={14} /> {t.hero.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            {t.hero.titleLine1}<br />{t.hero.titleLine2}
          </h1>
          <p className="text-lg sm:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/register')} className="btn-primary bg-white text-green-800 hover:bg-green-50 text-base px-8 py-3">
              {t.hero.ctaPrimary} <ArrowRight size={18} />
            </button>
            <a href="#services" className="btn-secondary border-white text-white hover:bg-white/10 text-base px-8 py-3">
              {t.hero.ctaSecondary}
            </a>
          </div>
          <div className="mt-10 flex justify-center">
            <a href="#stats" className="text-green-200 animate-bounce flex flex-col items-center gap-1 text-xs">
              {t.hero.scroll}
              <ChevronDown size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider mb-8">
            {t.stats.disclaimer}
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {statMeta.map(stat => {
              const Icon = stat.icon
              return (
                <div key={stat.key} className="text-center p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                  <div className={`inline-flex p-3 rounded-xl ${stat.bg} mb-4`}>
                    <Icon size={28} className={stat.color} />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500 font-medium">{t.stats[stat.key]}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-green-700 uppercase tracking-wider">{t.services.tag}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">{t.services.title}</h2>
            <p className="text-gray-500 max-w-xl mx-auto">{t.services.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.services.items.map((s, idx) => {
              const style = serviceStyles[idx]
              const Icon = style.icon
              return (
                <div key={idx} className={`${style.color} rounded-2xl p-6 border border-transparent hover:shadow-lg transition-shadow`}>
                  <div className={`inline-flex p-3 rounded-xl ${style.iconBg} mb-4`}>
                    <Icon size={22} className={style.iconColor} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-green-700 uppercase tracking-wider">{t.howItWorks.tag}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">{t.howItWorks.title}</h2>
            <p className="text-gray-500 max-w-xl mx-auto">{t.howItWorks.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {t.howItWorks.steps.map((step, i) => (
              <div key={i} className="relative">
                <div className="card hover:shadow-md transition-shadow">
                  <div className="text-3xl font-black text-green-100 mb-3">{String(i + 1).padStart(2, '0')}</div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">{step.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
                {i < t.howItWorks.steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-8 -right-3 z-10">
                    <ArrowRight size={20} className="text-green-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="about" className="py-20 bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-green-300 uppercase tracking-wider">{t.about.tag}</span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">{t.about.title}</h2>
              <p className="text-green-200 mb-8 leading-relaxed">{t.about.desc}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {t.about.benefits.map((b, idx) => {
                  const Icon = benefitIcons[idx]
                  return (
                    <div key={idx} className="flex gap-3">
                      <div className="p-2 bg-green-700 rounded-lg flex-shrink-0 h-fit">
                        <Icon size={18} className="text-green-300" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm mb-1">{b.title}</h4>
                        <p className="text-xs text-green-300">{b.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-green-700/50">
              <img
                src={`${import.meta.env.BASE_URL}images/farmers-field.jpg`}
                alt="Farmers working in field"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-green-700 uppercase tracking-wider">{t.testimonials.tag}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">{t.testimonials.title}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockTestimonials.map(item => (
              <div key={item.id} className="card hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">"{item.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-green-800 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {item.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.role}, {item.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.cta.title}</h2>
          <p className="text-gray-500 mb-8">{t.cta.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('/register')} className="btn-primary text-base px-8 py-3">
              {t.cta.btnPrimary} <ArrowRight size={18} />
            </button>
            <button onClick={() => navigate('/market-prices')} className="btn-secondary text-base px-8 py-3">
              {t.cta.btnSecondary} <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
