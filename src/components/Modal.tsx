import { X } from 'lucide-react'
import type { ReactNode } from 'react'
export default function Modal({ onClose, children, title }: { onClose: () => void; children: ReactNode; title: string }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 overflow-y-auto p-3" role="dialog" aria-label={title}>
      <div className="card max-w-2xl mx-auto my-4 relative">
        <button onClick={onClose} aria-label="Fechar" className="absolute right-3 top-3 p-2 rounded-full bg-pine/10 hover:bg-pine/20"><X /></button>
        {children}
      </div>
    </div>
  )
}
