import Modal from './Modal'
import type { State } from '../types'

export default function Chest({ years, year, onPick, onClose }: { years: Record<number, Partial<State>>; year: number; onPick: (y: number) => void; onClose: () => void }) {
  const list = Array.from(new Set([...Object.keys(years).map(Number), year])).sort((a, b) => b - a)
  const next = Math.max(...list) + 1
  return (
    <Modal onClose={onClose} title="Baú dos Natais">
      <h2 className="text-3xl font-bold text-xred pr-10">🎁 Baú dos Natais</h2>
      <div className="space-y-2 mt-4">{list.map(y => {
        const d = years[y]?.done || {}, m = years[y]?.memories || {}
        return <div key={y} className={`flex items-center gap-3 rounded-2xl p-3 ${y === year ? 'bg-gold/40' : 'bg-pine/5'}`}>
          <b className="text-2xl font-display">{y}</b>
          <span className="flex-1 text-sm">{Object.values(d).filter(Boolean).length} missões · {Object.keys(m).length} memórias</span>
          <button className="btn-gold !py-2" onClick={() => { onPick(y); onClose() }}>{y === year ? 'A ver' : 'Abrir'}</button>
        </div>
      })}</div>
      <button className="btn-red mt-4" onClick={() => { onPick(next); onClose() }}>✨ Começar o Natal {next}</button>
    </Modal>
  )
}
