import { useState } from 'react'
import { useBot } from '../context/BotContext'

export default function OrderPanel() {
  const { executeOrder, loading } = useBot()
  const [shares, setShares] = useState(1)
  const [action, setAction] = useState<'BUY' | 'SELL'>('BUY')

  const handleOrder = async () => {
    await executeOrder(action, shares)
  }

  return (
    <div className="card-glass card-hover p-6">
      <h3 className="text-lg font-bold text-white mb-4">Ejecutar Orden</h3>
      <div className="space-y-3">
        <div className="flex gap-2">
          <button
            onClick={() => setAction('BUY')}
            className={`flex-1 py-2 px-3 rounded-lg font-medium transition-all ${
              action === 'BUY'
                ? 'bg-green-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            COMPRAR
          </button>
          <button
            onClick={() => setAction('SELL')}
            className={`flex-1 py-2 px-3 rounded-lg font-medium transition-all ${
              action === 'SELL'
                ? 'bg-red-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            VENDER
          </button>
        </div>
        <div>
          <label className="text-sm text-slate-400 mb-2 block">Cantidad</label>
          <input
            type="number"
            min="1"
            value={shares}
            onChange={(e) => setShares(parseInt(e.target.value) || 1)}
            className="input-base w-full"
          />
        </div>
        <button onClick={handleOrder} disabled={loading} className="btn-primary w-full">
          {loading ? 'Procesando...' : 'Ejecutar Orden'}
        </button>
      </div>
    </div>
  )
}
