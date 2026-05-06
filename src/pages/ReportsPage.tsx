import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useReports } from '../context/ReportContext'
import ReportDetail from '../components/ReportDetail'

export default function ReportsPage() {
  const { reports } = useReports()
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null)

  const selectedReport = reports.find((r) => r.id === selectedReportId)

  // Prepare chart data
  const chartData = reports.map((report) => ({
    name: report.fileName.substring(0, 15),
    liquidez: report.data.liquidez,
    rentabilidad: report.data.rentabilidad,
    apalancamiento: report.data.apalancamiento,
  }))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-white mb-2">Análisis de Reportes</h1>
      <p className="text-slate-400 mb-8">Visualiza y compara tus estados financieros analizados</p>

      {reports.length === 0 ? (
        <div className="card-glass p-12 text-center">
          <p className="text-slate-400 text-lg">No hay reportes para mostrar</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Charts */}
          <div className="lg:col-span-2">
            <div className="card-glass p-6 mb-6">
              <h2 className="text-xl font-bold text-white mb-4">Indicadores Financieros</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: '#f1f5f9' }}
                  />
                  <Legend />
                  <Bar dataKey="liquidez" fill="#3b82f6" />
                  <Bar dataKey="rentabilidad" fill="#10b981" />
                  <Bar dataKey="apalancamiento" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {selectedReport && <ReportDetail report={selectedReport} />}
          </div>

          {/* Report List */}
          <div>
            <div className="card-glass p-6 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-4">Reportes</h2>
              <div className="space-y-2">
                {reports.map((report) => (
                  <button
                    key={report.id}
                    onClick={() => setSelectedReportId(report.id)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      selectedReportId === report.id
                        ? 'bg-blue-600/20 border border-blue-600/30 text-blue-400'
                        : 'hover:bg-slate-700/50 text-slate-300'
                    }`}
                  >
                    <p className="font-medium truncate">{report.fileName}</p>
                    <p className="text-xs text-slate-500 mt-1">{report.period}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
