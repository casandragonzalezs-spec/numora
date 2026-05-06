import { X } from 'lucide-react'
import { useState, useRef } from 'react'

interface UploadModalProps {
  onClose: () => void
  onUpload: (file: File) => void
}

export default function UploadModal({ onClose, onUpload }: UploadModalProps) {
  const [dragActive, setDragActive] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type.includes('excel') || file.type === 'application/pdf') {
        onUpload(file)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0])
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur flex items-center justify-center z-50">
      <div className="card-glass p-8 rounded-xl max-w-md w-full mx-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-slate-700/50 rounded-lg text-slate-400 hover:text-slate-200 transition-all"
        >
          <X size={20} />
        </button>

        {/* Content */}
        <h2 className="text-2xl font-bold text-white mb-2">Cargar Estado Financiero</h2>
        <p className="text-slate-400 text-sm mb-6">Arrastra tu archivo aquí o selecciona uno</p>

        {/* Drag Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
            dragActive
              ? 'border-blue-500 bg-blue-500/10'
              : 'border-slate-600 hover:border-slate-500'
          }`}
        >
          <input
            ref={fileInput}
            type="file"
            onChange={handleChange}
            accept=".xlsx,.xls,.pdf"
            className="hidden"
          />
          <p className="text-slate-400 text-sm mb-2">Formatos soportados: Excel (.xlsx, .xls), PDF</p>
          <button
            onClick={() => fileInput.current?.click()}
            className="btn-primary mt-2"
          >
            Seleccionar Archivo
          </button>
        </div>
      </div>
    </div>
  )
}
