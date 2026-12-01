import { Camera } from 'lucide-react'
import Modal from './Modal'
import { resizePhoto, isOpen } from '../store'
import type { Activity, State } from '../types'

export default function Album({ s, setS, acts, onClose }: { s: State; setS: (f: (s: State) => State) => void; acts: Activity[]; onClose: () => void }) {
  const days = acts.filter(a => s.done[a.id] || isOpen(a.id, s))
  const upd = (id: number, f: (m: { text: string; photos: string[] }) => { text: string; photos: string[] }) =>
    setS(x => ({ ...x, memories: { ...x.memories, [id]: f(x.memories[id] || { text: '', photos: [] }) } }))
  const add = async (id: number, files: FileList | null) => {
    if (!files) return
    for (const f of Array.from(files)) { try { const p = await resizePhoto(f); upd(id, m => ({ ...m, photos: [...m.photos, p] })) } catch { alert('Não foi possível ler esta fotografia.') } }
  }
  return (
    <Modal onClose={onClose} title="Álbum">
      <h2 className="text-3xl font-bold text-xred pr-10">📖 O Nosso Álbum de Natal</h2>
      {days.length === 0 && <p className="mt-4">Ainda não há dias abertos. Cada missão cumprida ganha aqui uma página!</p>}
      <div className="space-y-4 mt-4">{days.map(a => {
        const m = s.memories[a.id] || { text: '', photos: [] }
        return (
          <div key={a.id} className="bg-pine/5 rounded-2xl p-3">
            <h3 className="font-bold text-lg">{a.emoji} Dia {a.id} — {a.title} {s.done[a.id] && '⭐'}</h3>
            <textarea className="w-full rounded-xl p-2 mt-2 border border-pine/20" rows={2} placeholder="O que aconteceu hoje?" value={m.text} onChange={e => upd(a.id, x => ({ ...x, text: e.target.value }))} />
            <div className="flex flex-wrap gap-2 mt-2">
              {m.photos.map((p, i) => (
                <div key={i} className="relative"><img src={p} alt={`Foto ${i + 1} do dia ${a.id}`} className="h-24 w-24 object-cover rounded-xl" />
                  <button aria-label="Remover foto" className="absolute -top-2 -right-2 bg-xred text-white rounded-full w-6 h-6" onClick={() => upd(a.id, x => ({ ...x, photos: x.photos.filter((_, j) => j !== i) }))}>×</button></div>
              ))}
              <label className="h-24 w-24 grid place-items-center rounded-xl border-2 border-dashed border-pine/40 cursor-pointer"><Camera /><input type="file" accept="image/*" multiple className="sr-only" onChange={e => add(a.id, e.target.files)} /></label>
            </div>
          </div>
        )
      })}</div>
    </Modal>
  )
}
