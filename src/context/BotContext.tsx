import React, { createContext, useContext, useState, useEffect } from 'react'

interface BotStatus {
  symbol: string
  last_price: number
  rsi: number
  ema_fast: number
  ema_slow: number
  position_type: string
  last_update: string
}

interface BotContextType {
  status: BotStatus | null
  loading: boolean
  error: string | null
  refreshStatus: () => Promise<void>
  changeSymbol: (symbol: string) => Promise<void>
  executeOrder: (action: string, shares: number) => Promise<void>
}

const BotContext = createContext<BotContextType>({
  status: null,
  loading: false,
  error: null,
  refreshStatus: async () => {},
  changeSymbol: async () => {},
  executeOrder: async () => {},
})

export function BotProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<BotStatus | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refreshStatus = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/bot/status')
      if (!response.ok) throw new Error('Failed to fetch bot status')
      const data = await response.json()
      setStatus(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const changeSymbol = async (symbol: string) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/bot/symbol', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symbol }),
      })
      if (!response.ok) throw new Error('Failed to change symbol')
      await refreshStatus()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const executeOrder = async (action: string, shares: number) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/bot/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, shares }),
      })
      if (!response.ok) throw new Error('Failed to execute order')
      await refreshStatus()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshStatus()
    const interval = setInterval(refreshStatus, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <BotContext.Provider value={{ status, loading, error, refreshStatus, changeSymbol, executeOrder }}>
      {children}
    </BotContext.Provider>
  )
}

export function useBot() {
  return useContext(BotContext)
}
