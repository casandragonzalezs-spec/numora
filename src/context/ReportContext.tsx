import React, { createContext, useContext, useState } from 'react'

export interface FinancialReport {
  id: string
  userId: string
  fileName: string
  period: string
  data: {
    liquidez: number
    apalancamiento: number
    rentabilidad: number
    margenEbitda: number
    riesgoSintetico: number
  }
  analysis: string
  createdAt: string
}

interface ReportContextType {
  reports: FinancialReport[]
  loading: boolean
  error: string | null
  addReport: (report: FinancialReport) => void
  removeReport: (id: string) => void
  updateReport: (id: string, report: FinancialReport) => void
}

const ReportContext = createContext<ReportContextType>({
  reports: [],
  loading: false,
  error: null,
  addReport: () => {},
  removeReport: () => {},
  updateReport: () => {},
})

export function ReportProvider({ children }: { children: React.ReactNode }) {
  const [reports, setReports] = useState<FinancialReport[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addReport = (report: FinancialReport) => {
    setReports((prev) => [report, ...prev])
  }

  const removeReport = (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id))
  }

  const updateReport = (id: string, updatedReport: FinancialReport) => {
    setReports((prev) => prev.map((r) => (r.id === id ? updatedReport : r)))
  }

  return (
    <ReportContext.Provider value={{ reports, loading, error, addReport, removeReport, updateReport }}>
      {children}
    </ReportContext.Provider>
  )
}

export function useReports() {
  return useContext(ReportContext)
}
