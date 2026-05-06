import { BarChart3, FileText, Bot, Settings } from 'lucide-react'
import './Navigation.css'

interface NavigationProps {
  currentPage: 'dashboard' | 'reports' | 'bot'
  setCurrentPage: (page: 'dashboard' | 'reports' | 'bot') => void
}

export default function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'reports', label: 'Reportes', icon: FileText },
    { id: 'bot', label: 'Bot Status', icon: Bot },
  ] as const

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-700 bg-slate-900/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:inline">Numora</span>
          </div>

          {/* Nav Items */}
          <div className="flex gap-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setCurrentPage(id)}
                className={`nav-item flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                  currentPage === id
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon size={18} />
                <span className="hidden sm:inline text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>

          {/* Settings */}
          <button className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all">
            <Settings size={20} />
          </button>
        </div>
      </div>
    </nav>
  )
}
