import { FinancialReport } from '../context/ReportContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface ReportDetailProps {
  report: FinancialReport
}

export default function ReportDetail({ report }: ReportDetailProps) {
  const chartData = [
    { metric: 'Liquidez', value: report.data.liquidez },
    { metric: 'Apalancamiento', value: report.data.apalancamiento },
    { metric: 'Rentabilidad', value: report.data.rentabilidad },
    { metric: 'Margen EBITDA', value: report.data.margenEbitda },
    { metric: 'Riesgo Sintético', value: report.data.riesgoSintetico },
  ]

  return (
    <div className="card-glass p-6">
      <h2 className="text-xl font-bold text-white mb-4">Detalle del Análisis</h2>

      {/* Chart */}
      <div className="mb-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="metric" stroke="#94a3b8" angle={-45} textAnchor="end" height={80} />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
              }}
              labelStyle={{ color: '#f1f5f9' }}
              formatter={(value: number) => value.toFixed(1)}
            />
            <Bar dataKey="value" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Analysis Text */}
      <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
        <h3 className="font-bold text-white mb-2">Análisis de IA</h3>
        <p className="text-slate-300 text-sm leading-relaxed">{report.analysis}</p>
      </div>

      {/* Metadata */}
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-slate-400">Período</p>
          <p className="text-white font-medium">{report.period}</p>
        </div>
        <div>
          <p className="text-slate-400">Procesado</p>
          <p className="text-white font-medium">{new Date(report.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )
}
