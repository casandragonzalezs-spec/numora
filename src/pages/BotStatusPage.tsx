import { useBot } from '../context/BotContext'
import BotCard from '../components/BotCard'
import SymbolSelector from '../components/SymbolSelector'
import OrderPanel from '../components/OrderPanel'

export default function BotStatusPage() {
  const { status, loading, error } = useBot()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-white mb-2">Estado del Bot de Trading</h1>
      <p className="text-slate-400 mb-8">Monitorea el estado en tiempo real de tu bot de trading automático</p>

      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
          <p className="text-red-400">Error: {error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Status */}
        <div className="lg:col-span-2">
          <BotCard status={status} loading={loading} />
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <SymbolSelector />
          <OrderPanel />
        </div>
      </div>
    </div>
  )
}
