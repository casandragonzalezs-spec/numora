import { FinancialReport } from '../context/ReportContext'
import { FileText, Trash2 } from 'lucide-react'
import { useReports } from '../context/ReportContext'

interface ReportCardProps {
  report: FinancialReport
}

export default function ReportCard({ report }: ReportCardProps) {
  const { removeReport } = useReports()

  const getHealthColor = (value: number) => {
    if (value > 70) return 'text-green-400'
    if (value > 40) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="card-glass card-hover p-6 relative overflow-hidden group">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all"></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 rounded-lg">
              <FileText size={20} className="text-blue-400" />
            </div>
            <div>
              <h3 className="font-bold text-white truncate">{report.fileName}</h3>
              <p className="text-xs text-slate-500">{report.period}</p>
            </div>
          </div>
          <button
            onClick={() => removeReport(report.id)}
            className="p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400 transition-all"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-slate-400 mb-1">Liquidez</p>
            <p className={`text-lg font-bold ${getHealthColor(report.data.liquidez)}`}>
              {report.data.liquidez.toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Rentabilidad</p>
            <p className={`text-lg font-bold ${getHealthColor(report.data.rentabilidad)}`}>
              {report.data.rentabilidad.toFixed(1)}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Apalancamiento</p>
            <p className="text-lg font-bold text-orange-400">{report.data.apalancamiento.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-xs text-slate-400 mb-1">Margen EBITDA</p>
            <p className="text-lg font-bold text-purple-400">{report.data.margenEbitda.toFixed(1)}%</p>
          </div>
        </div>

        {/* Analysis */}
        <div className="pt-4 border-t border-slate-700/50">
          <p className="text-sm text-slate-300 line-clamp-2">{report.analysis}</p>
        </div>
      </div>
    </div>
  )
}
