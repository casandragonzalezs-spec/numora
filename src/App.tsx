import { useState, useEffect } from 'react'
import { AuthProvider } from './context/AuthContext'
import { BotProvider } from './context/BotContext'
import { ReportProvider } from './context/ReportContext'
import Navigation from './components/Navigation'
import Dashboard from './pages/Dashboard'
import ReportsPage from './pages/ReportsPage'
import BotStatusPage from './pages/BotStatusPage'
import './App.css'

type Page = 'dashboard' | 'reports' | 'bot'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize app
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          <p className="mt-4 text-white text-lg">Inicializando Numora...</p>
        </div>
      </div>
    )
  }

  return (
    <AuthProvider>
      <ReportProvider>
        <BotProvider>
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
            
            <main className="pt-20">
              {currentPage === 'dashboard' && <Dashboard />}
              {currentPage === 'reports' && <ReportsPage />}
              {currentPage === 'bot' && <BotStatusPage />}
            </main>
          </div>
        </BotProvider>
      </ReportProvider>
    </AuthProvider>
  )
}

export default App
