import { useState } from 'react'
import Modal from './Modal'
import { drawSurprise, POOL } from '../data'
import type { Activity, State } from '../types'

export default function Parents({ s, setS, acts, onClose }: { s: State; setS: (f: (s: State) => State) => void; acts: Activity[]; onClose: () => void }) {
  const [ok, setOk] = useState(false), [pin, setPin] = useState(''), [edit, setEdit] = useState<Activity | null>(null)
  const [np, setNp] = useState(''), [nt, setNt] = useState(''), [nd, setNd] = useState(''), [ns, setNs] = useState('')
  const done = Object.values(s.done).filter(Boolean).length
  const inp = 'w-full rounded-xl p-2 border border-pine/30 mb-2'
  const draw = () => { const p = drawSurprise(s.extras.map(e => e.title)); if (!p) return alert('Já saíram todas as surpresas!'); setS(x => ({ ...x, extras: [...x.extras, { ...p, id: 100 + x.extras.length }] })) }
  const exp = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([localStorage.getItem('magia24:v2') || '{}'], { type: 'application/json' })); a.download = 'magia24-copia.json'; a.click() }
  const imp = (f?: File) => { if (f) f.text().then(t => { try { JSON.parse(t); localStorage.setItem('magia24:v2', t); location.reload() } catch { alert('Ficheiro inválido.') } }) }
  if (!ok) return (
    <Modal onClose={onClose} title="Modo Pais">
      <h2 className="text-2xl font-bold">🔒 Modo Pais</h2>
      <input type="password" inputMode="numeric" className={inp + ' mt-3'} placeholder="PIN" value={pin} onChange={e => setPin(e.target.value)} />
      <button className="btn-red" onClick={() => pin === s.pin ? setOk(true) : alert('PIN incorreto.')}>Entrar</button>
    </Modal>
  )
  const patch = (id: number, p: Partial<Activity>) => setS(x => ({ ...x, custom: { ...x.custom, [id]: { ...x.custom[id], ...p } } }))
  return (
    <Modal onClose={onClose} title="Modo Pais">
      <h2 className="text-2xl font-bold pr-10">👨‍👩‍👧‍👦 Modo Pais — {done}/24 concluídos</h2>
      <label className="block mt-3 font-bold">Nome da equipa</label>
      <input className={inp} value={s.team} onChange={e => setS(x => ({ ...x, team: e.target.value }))} />
      <div className="space-y-1">{acts.map(a => (
        <div key={a.id} className="flex items-center gap-2 bg-pine/5 rounded-xl p-2">
          <span className="flex-1">{a.emoji} {a.id}. {a.title}</span>
          <button className="px-2 py-1 rounded bg-gold/60" onClick={() => setS(x => ({ ...x, unlocked: x.unlocked.includes(a.id) ? x.unlocked.filter(d => d !== a.id) : [...x.unlocked, a.id] }))}>{s.unlocked.includes(a.id) ? '🔓' : '🔒'}</button>
          <button className="px-2 py-1 rounded bg-pine/20" onClick={() => setS(x => ({ ...x, done: { ...x.done, [a.id]: !x.done[a.id] }, started: { ...x.started, [a.id]: true } }))}>{s.done[a.id] ? '⭐' : '☆'}</button>
          <button className="px-2 py-1 rounded bg-pine/20" onClick={() => setEdit(a)}>✏️</button>
        </div>))}</div>
      {edit && (
        <div className="mt-3 bg-gold/20 rounded-2xl p-3">
          <b>Editar dia {edit.id}</b>
          <input className={inp} value={edit.title} onChange={e => setEdit({ ...edit, title: e.target.value })} />
          <textarea className={inp} rows={2} value={edit.desc} onChange={e => setEdit({ ...edit, desc: e.target.value })} />
          <textarea className={inp} rows={4} value={edit.steps.join('\n')} onChange={e => setEdit({ ...edit, steps: e.target.value.split('\n') })} />
          <button className="btn-gold" onClick={() => { patch(edit.id, { title: edit.title, desc: edit.desc, steps: edit.steps.filter(Boolean) }); setEdit(null) }}>Guardar</button>
        </div>)}
      <h3 className="text-xl font-bold mt-4">Novo evento ou atividade extra ({s.extras.length})</h3>
      <input className={inp} placeholder="Título" value={nt} onChange={e => setNt(e.target.value)} />
      <textarea className={inp} placeholder="Descrição" value={nd} onChange={e => setNd(e.target.value)} />
      <textarea className={inp} rows={3} placeholder="Passos (um por linha)" value={ns} onChange={e => setNs(e.target.value)} />
      <button className="btn-gold" onClick={() => { if (!nt.trim()) return; setS(x => ({ ...x, extras: [...x.extras, { id: 100 + x.extras.length, emoji: '✨', title: nt, desc: nd, steps: ns.split('\n').filter(Boolean), materials: ['—'], time: '—', level: '—', people: '—', kid7: '—', kid11: '—', joint: '—', alt: '—' }] })); setNt(''); setNd(''); setNs('') }}>Adicionar extra</button>
      <h3 className="text-xl font-bold mt-4">Calendário do Natal {s.year}</h3>
      <div className="flex gap-2 mb-2">{[['classico', 'Clássico'], ['aprender', 'Aprender e Criar']].map(([k, n]) => <button key={k} className={`btn-ghost !py-2 !text-pine2 ${s.pack === k ? '!bg-gold' : '!bg-pine/20'}`} onClick={() => setS(x => ({ ...x, pack: k }))}>{n}</button>)}</div>
      <button className="btn-gold" onClick={draw}>🎲 Sortear atividade-surpresa</button>
      <h3 className="text-xl font-bold mt-4">Cópia de segurança</h3>
      <p className="text-sm">As memórias vivem neste navegador. Guarda uma cópia todos os anos!</p>
      <button className="btn-gold mr-2" onClick={exp}>Exportar</button>
      <label className="btn-ghost !bg-pine/20 !text-pine2 inline-block cursor-pointer">Importar<input type="file" accept="application/json" className="sr-only" onChange={e => imp(e.target.files?.[0])} /></label>
      <h3 className="text-xl font-bold mt-4">Alterar PIN</h3>
      <input className={inp} inputMode="numeric" placeholder="Novo PIN (4+ dígitos)" value={np} onChange={e => setNp(e.target.value)} />
      <button className="btn-ghost !bg-pine/20 !text-pine2" onClick={() => { if (np.length >= 4) { setS(x => ({ ...x, pin: np })); setNp(''); alert('PIN alterado.') } else alert('Mínimo 4 dígitos.') }}>Guardar PIN</button>
      <button className="btn-red mt-4 block" onClick={() => { if (confirm('Apagar TODO o progresso e memórias?')) { localStorage.removeItem('magia24:v2'); location.reload() } }}>Repor tudo</button>
    </Modal>
  )
}
