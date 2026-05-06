import { useState } from 'react'
import { Upload, TrendingUp, AlertCircle } from 'lucide-react'
import { useReports, FinancialReport } from '../context/ReportContext'
import { useAuth } from '../context/AuthContext'
import ReportCard from '../components/ReportCard'
import UploadModal from '../components/UploadModal'

export default function Dashboard() {
  const { reports, addReport } = useReports()
  const { user } = useAuth()
  const [showUploadModal, setShowUploadModal] = useState(false)

  const handleFileUpload = async (file: File) => {
    // Simulate file processing
    const newReport: FinancialReport = {
      id: Date.now().toString(),
      userId: user?.uid || 'guest',
      fileName: file.name,
      period: new Date().toISOString().split('T')[0],
      data: {
        liquidez: Math.random() * 100,
        apalancamiento: Math.random() * 100,
        rentabilidad: Math.random() * 100,
        margenEbitda: Math.random() * 100,
        riesgoSintetico: Math.random() * 100,
      },
      analysis: 'Análisis de estado financiero procesado por IA',
      createdAt: new Date().toISOString(),
    }
    addReport(newReport)
    setShowUploadModal(false)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard Financiero</h1>
        <p className="text-slate-400">Análisis inteligente de estados financieros con IA</p>
      </div>

      {/* Upload Section */}
      <div
        onClick={() => setShowUploadModal(true)}
        className="card-glass card-hover mb-8 p-8 border-2 border-dashed border-slate-600 cursor-pointer flex flex-col items-center justify-center"
      >
        <Upload size={48} className="text-blue-400 mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Carga tu Estado Financiero</h2>
        <p className="text-slate-400 mb-4">Soportamos archivos Excel (.xlsx, .xls) y PDF</p>
        <button className="btn-primary">Seleccionar Archivo</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Reportes Procesados</p>
              <p className="text-3xl font-bold text-white mt-2">{reports.length}</p>
            </div>
            <TrendingUp size={32} className="text-green-400" />
          </div>
        </div>
        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Análisis Realizados</p>
              <p className="text-3xl font-bold text-white mt-2">{reports.length}</p>
            </div>
            <TrendingUp size={32} className="text-blue-400" />
          </div>
        </div>
        <div className="card-glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Precisión IA</p>
              <p className="text-3xl font-bold text-white mt-2">95%</p>
            </div>
            <AlertCircle size={32} className="text-purple-400" />
          </div>
        </div>
      </div>

      {/* Reports Grid */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Mis Reportes</h2>
        {reports.length === 0 ? (
          <div className="card-glass p-12 text-center">
            <p className="text-slate-400 text-lg">No hay reportes cargados aún</p>
            <p className="text-slate-500 text-sm mt-2">Carga tu primer estado financiero para comenzar</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadModal onClose={() => setShowUploadModal(false)} onUpload={handleFileUpload} />
      )}
    </div>
  )
}
