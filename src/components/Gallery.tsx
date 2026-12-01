import { useEffect, useState } from 'react'
import { Pause, Play, Printer } from 'lucide-react'
import Modal from './Modal'
import type { Activity, State } from '../types'

export default function Gallery({ s, acts, onClose }: { s: State; acts: Activity[]; onClose: () => void }) {
  const items = acts.filter(a => { const m = s.memories[a.id]; return m && (m.text || m.photos.length) }).map(a => ({ a, m: s.memories[a.id] }))
  const [i, setI] = useState(0), [play, setPlay] = useState(true)
  useEffect(() => { if (!play || items.length < 2) return; const t = setInterval(() => setI(x => (x + 1) % items.length), 4500); return () => clearInterval(t) }, [play, items.length])
  const cur = items[i]
  return (
    <Modal onClose={onClose} title="Galeria">
      <h2 className="text-3xl font-bold text-xred pr-10">🎞️ O Nosso Natal {s.year}</h2>
      {!cur ? <p className="mt-4">Ainda não há memórias. Junta fotografias e textos no Álbum e volta aqui para ver a retrospetiva!</p> : (
        <>
          <div className="mt-4 rounded-2xl bg-pine2 text-snow p-3 text-center min-h-[16rem] grid place-items-center">
            <div key={i} className="pop">
              {cur.m.photos[0] && <img src={cur.m.photos[0]} alt={`Dia ${cur.a.id}`} className="max-h-64 mx-auto rounded-xl" />}
              <p className="font-display text-xl mt-2">{cur.a.emoji} Dia {cur.a.id} — {cur.a.title}</p>
              <p className="italic">{cur.m.text}</p>
            </div>
          </div>
          <div className="flex gap-2 justify-center mt-2 print:hidden">
            <button className="btn-ghost !bg-pine/20 !text-pine2 !py-2" onClick={() => setPlay(!play)} aria-label="Pausar ou retomar">{play ? <Pause /> : <Play />}</button>
            <button className="btn-ghost !bg-pine/20 !text-pine2 !py-2" onClick={() => window.print()} aria-label="Imprimir"><Printer /></button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-4">{items.flatMap(({ a, m }) => m.photos.map((p, k) => <img key={`${a.id}-${k}`} src={p} alt={`Dia ${a.id}`} className="aspect-square object-cover rounded-xl" />))}</div>
          <ul className="mt-4 space-y-2">{items.map(({ a, m }) => <li key={a.id}><b>Dia {a.id} — {a.title}:</b> {m.text}</li>)}</ul>
        </>
      )}
    </Modal>
  )
}
