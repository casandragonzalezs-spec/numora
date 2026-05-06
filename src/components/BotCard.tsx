import { TrendingUp, TrendingDown, Activity } from 'lucide-react'
import { useBot } from '../context/BotContext'

interface BotCardProps {
  status: any
  loading: boolean
}

export default function BotCard({ status, loading }: BotCardProps) {
  const { refreshStatus } = useBot()

  if (loading) {
    return (
      <div className="card-glass p-8 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!status) {
    return (
      <div className="card-glass p-8 text-center">
        <p className="text-slate-400">No hay datos disponibles</p>
      </div>
    )
  }

  return (
    <div className="card-glass card-hover p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-white">{status.symbol}</h2>
          <p className="text-slate-400 text-sm mt-1">Última actualización: {new Date(status.last_update).toLocaleTimeString()}</p>
        </div>
        <div className="p-4 bg-green-500/10 rounded-full">
          <Activity size={32} className="text-green-400" />
        </div>
      </div>

      {/* Price */}
      <div className="mb-6">
        <p className="text-slate-400 text-sm mb-2">Precio Actual</p>
        <div className="flex items-baseline gap-2">
          <p className="text-4xl font-bold text-white">${status.last_price.toFixed(2)}</p>
          <p className="text-green-400 text-lg">+2.5%</p>
        </div>
      </div>

      {/* Indicators */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-800/50 p-4 rounded-lg">
          <p className="text-slate-400 text-xs mb-2">RSI</p>
          <p className="text-2xl font-bold text-blue-400">{status.rsi.toFixed(1)}</p>
          <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${(status.rsi / 100) * 100}%` }}
            ></div>
          </div>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-lg">
          <p className="text-slate-400 text-xs mb-2">EMA Rápido</p>
          <p className="text-2xl font-bold text-purple-400">${status.ema_fast.toFixed(2)}</p>
        </div>
        <div className="bg-slate-800/50 p-4 rounded-lg">
          <p className="text-slate-400 text-xs mb-2">EMA Lento</p>
          <p className="text-2xl font-bold text-orange-400">${status.ema_slow.toFixed(2)}</p>
        </div>
      </div>

      {/* Position */}
      <div className="mt-6 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50">
        <p className="text-slate-400 text-sm mb-2">Posición Actual</p>
        <p className="text-xl font-bold text-white">{status.position_type}</p>
      </div>

      {/* Refresh Button */}
      <button
        onClick={refreshStatus}
        className="mt-6 w-full btn-primary"
      >
        Actualizar Estado
      </button>
    </div>
  )
}
