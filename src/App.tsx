import { useState } from 'react'
import { Gift, BookHeart, Trophy, Lock, Star, Music, VolumeX, Film, Dices, Archive } from 'lucide-react'
import Snow from './components/Snow'
import ActivityView from './components/ActivityView'
import Album from './components/Album'
import Medals from './components/Medals'
import Parents from './components/Parents'
import Gallery from './components/Gallery'
import Chest from './components/Chest'
import { Elf, Reindeer, Village } from './components/Illustrations'
import { ACTS, ELF, POOL, drawSurprise } from './data'
import { isOpen, useStore } from './store'
import { musicOn, startMusic, stopMusic } from './music'

const ROWS = [2, 3, 4, 5, 5, 5]
type View = null | 'album' | 'medals' | 'parents' | 'gallery' | 'chest'

export default function App() {
  const [s, setS, api] = useStore()
  const [day, setDay] = useState<number | null>(null)
  const [view, setView] = useState<View>(null)
  const [music, setMusic] = useState(false)
  const base = (s.pack === 'aprender' ? POOL : ACTS).map(a => ({ ...a, ...s.custom[a.id] }))
  const acts = [...base, ...s.extras]
  const now = new Date()
  const left = Math.max(0, Math.ceil((new Date(s.year, 11, 25).getTime() - now.getTime()) / 864e5))
  const done = Array.from({ length: 24 }, (_, i) => s.done[i + 1]).filter(Boolean).length
  const today = now.getFullYear() === s.year && now.getMonth() === 11 ? Math.min(now.getDate(), 24) : 0
  const next = base.find(a => isOpen(a.id, s) && !s.done[a.id])
  const msg = ELF[(today || 1) % ELF.length]
  const capsule = api.root.years[s.year - 1]?.memories?.[22]?.text
  const surprise = () => {
    const p = drawSurprise(s.extras.map(e => e.title))
    if (!p) return alert('Já saíram todas as surpresas deste Natal!')
    const id = 100 + s.extras.length
    setS(x => ({ ...x, extras: [...x.extras, { ...p, id }] })); setDay(id)
  }
  const toggleMusic = () => { if (musicOn()) { stopMusic(); setMusic(false) } else { startMusic(); setMusic(true) } }
  let n = 0
  return (
    <div className="relative max-w-3xl mx-auto p-4 pb-16">
      <Snow />
      <header className="relative z-10 text-center">
        <button onClick={toggleMusic} aria-label={music ? 'Desligar música' : 'Ligar música'} className="absolute right-0 top-0 z-10 p-3 rounded-full bg-black/40">{music ? <Music /> : <VolumeX />}</button>
        <Village />
        <h1 className="text-4xl sm:text-5xl font-bold text-gold drop-shadow mt-3">24 Dias de Magia em Família</h1>
        <p className="mt-1 text-lg">Todos os dias uma aventura. Todas as aventuras uma memória.</p>
        <p className="mt-2 font-bold">Natal {s.year} · {left > 0 ? `faltam ${left} dias 🎅` : 'Feliz Natal! 🎄'}</p>
        <div className="mt-2 h-4 rounded-full bg-white/20 overflow-hidden" role="progressbar" aria-valuenow={done} aria-valuemax={24}><div className="h-full bg-gold transition-all" style={{ width: `${(done / 24) * 100}%` }} /></div>
        <p className="text-sm">{done}/24 missões concluídas</p>
      </header>
      <div className="relative z-10 card mt-4 flex gap-3 items-center"><div className="w-16 shrink-0"><Elf /></div><p className="font-bold">{msg}</p></div>
      {capsule && isOpen(24, s) && <div className="relative z-10 card mt-3 pop"><b>⏳ Cápsula do tempo de {s.year - 1}</b><p className="italic mt-1">{capsule}</p></div>}
      <main className="relative z-10 mt-6 text-center">
        <div className="text-5xl twinkle" aria-hidden>⭐</div>
        <div className="space-y-2" aria-label="Árvore de Natal">
          {ROWS.map((c, r) => (
            <div key={r} className="flex justify-center gap-2">{Array.from({ length: c }, () => {
              const id = ++n, open = isOpen(id, s), ok = s.done[id]
              const col = ['bg-xred', 'bg-emerald-600', 'bg-gold text-pine2'][id % 3]
              return (
                <button key={id} disabled={!open} onClick={() => setDay(id)} aria-label={`Dia ${id}${open ? '' : ' bloqueado'}${ok ? ' concluído' : ''}`}
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl font-display font-bold text-xl shadow-lg border-2 border-white/60 transition active:scale-90 ${col} ${open ? 'hover:-translate-y-1' : 'opacity-40 grayscale'} ${id === today && !ok ? 'wiggle ring-4 ring-white' : ''}`}>
                  {ok ? <Star className="mx-auto" fill="currentColor" /> : open ? id : <Lock className="mx-auto" size={20} />}
                </button>)
            })}</div>
          ))}
        </div>
        <div className="mx-auto w-10 h-8 bg-wood rounded-b-lg mt-2" />
        <div className="w-24 mx-auto mt-2"><Reindeer /></div>
        <div className="flex flex-wrap gap-3 justify-center mt-4">
          <button className="btn-red" disabled={!next} onClick={() => next && setDay(next.id)}><Gift className="inline mr-2" />Presente do dia</button>
          <button className="btn-gold" onClick={surprise}><Dices className="inline mr-2" />Presente-surpresa</button>
          <button className="btn-gold" onClick={() => setView('album')}><BookHeart className="inline mr-2" />Álbum</button>
          <button className="btn-gold" onClick={() => setView('gallery')}><Film className="inline mr-2" />Galeria</button>
          <button className="btn-gold" onClick={() => setView('medals')}><Trophy className="inline mr-2" />Conquistas</button>
          <button className="btn-ghost" onClick={() => setView('chest')}><Archive className="inline mr-2" />Baú dos Natais</button>
          <button className="btn-ghost" onClick={() => setView('parents')}>🔒 Pais</button>
        </div>
        {s.extras.length > 0 && <><h2 className="mt-6 text-xl font-bold">Eventos e surpresas</h2><div className="mt-2 flex flex-wrap gap-2 justify-center">{s.extras.map(e => <button key={e.id} className="btn-ghost !py-2" onClick={() => setDay(e.id)}>{s.done[e.id] ? '⭐' : e.emoji} {e.title}</button>)}</div></>}
        <p className="mt-8 text-sm opacity-80 max-w-md mx-auto">Este Natal, o melhor presente não está debaixo da árvore. Está nos momentos que vivemos juntos.</p>
      </main>
      {day !== null && (() => { const a = acts.find(x => x.id === day); return a ? <ActivityView key={`${s.year}-${day}`} a={a} s={s} setS={setS} onClose={() => setDay(null)} onAlbum={() => setView('album')} /> : null })()}
      {view === 'album' && <Album s={s} setS={setS} acts={acts} onClose={() => setView(null)} />}
      {view === 'gallery' && <Gallery s={s} acts={acts} onClose={() => setView(null)} />}
      {view === 'medals' && <Medals s={s} onClose={() => setView(null)} />}
      {view === 'chest' && <Chest years={api.root.years} year={s.year} onPick={api.setYear} onClose={() => setView(null)} />}
      {view === 'parents' && <Parents s={s} setS={setS} acts={base} onClose={() => setView(null)} />}
    </div>
  )
}
