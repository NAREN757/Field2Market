import React from 'react'
import { Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LANGUAGES } from '../data/translations'

export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useLanguage()

  return (
    <div className="inline-flex items-center gap-1.5 bg-gray-100 rounded-lg p-1" role="group" aria-label="Language selector">
      {!compact && <Globe size={14} className="text-green-800 ml-1.5 hidden sm:block" />}
      {LANGUAGES.map(l => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          className={`px-2 py-1 rounded-md text-xs font-medium transition-colors ${
            lang === l.code
              ? 'bg-green-800 text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
          }`}
          title={l.label}
        >
          {l.native}
        </button>
      ))}
    </div>
  )
}
