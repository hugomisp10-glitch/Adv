import Modal from './Modal'
import { MEDALS, MEDALS2 } from '../data'
import type { State } from '../types'

export default function Medals({ s, onClose }: { s: State; onClose: () => void }) {
  const total = Array.from({ length: 24 }, (_, i) => s.done[i + 1]).filter(Boolean).length, list = s.pack === 'aprender' ? MEDALS2 : MEDALS
  return (
    <Modal onClose={onClose} title="Conquistas">
      <h2 className="text-3xl font-bold text-xred pr-10">🏆 Conquistas da Família</h2>
      <div className="grid grid-cols-2 gap-3 mt-4">{list.map(m => {
        const n = m.days.filter(d => s.done[d]).length, got = n === m.days.length
        return <div key={m.id} className={`rounded-2xl p-3 text-center ${got ? 'bg-gold/50 pop' : 'bg-pine/5 opacity-60'}`}><div className="text-5xl">{got ? m.icon : '🔒'}</div><b>{m.name}</b><p className="text-sm">{n}/{m.days.length} missões</p></div>
      })}</div>
      {total >= 24 && (
        <div className="mt-6 border-8 border-double border-gold rounded-3xl p-6 text-center bg-snow pop">
          <p className="text-5xl">🎄</p><h3 className="text-3xl font-bold text-xred">FAMÍLIA OFICIAL DA MAGIA DE NATAL — {s.year}</h3>
          <p className="mt-2">{s.team} concluiu as 24 missões. Parabéns!</p>
          <button className="btn-gold mt-4 print:hidden" onClick={() => window.print()}>Imprimir certificado</button>
        </div>
      )}
    </Modal>
  )
}
