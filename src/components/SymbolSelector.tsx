import { useState } from 'react'
import { useBot } from '../context/BotContext'

const SYMBOLS = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'BTC', 'ETH', 'NVDA']

export default function SymbolSelector() {
  const { status, changeSymbol, loading } = useBot()
  const [selectedSymbol, setSelectedSymbol] = useState(status?.symbol || 'AAPL')

  const handleChange = async () => {
    await changeSymbol(selectedSymbol)
  }

  return (
    <div className="card-glass card-hover p-6">
      <h3 className="text-lg font-bold text-white mb-4">Cambiar Símbolo</h3>
      <div className="space-y-3">
        <select
          value={selectedSymbol}
          onChange={(e) => setSelectedSymbol(e.target.value)}
          className="input-base w-full"
        >
          {SYMBOLS.map((symbol) => (
            <option key={symbol} value={symbol}>
              {symbol}
            </option>
          ))}
        </select>
        <button onClick={handleChange} disabled={loading} className="btn-primary w-full">
          {loading ? 'Cambiando...' : 'Cambiar Símbolo'}
        </button>
      </div>
    </div>
  )
}
