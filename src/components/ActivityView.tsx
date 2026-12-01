import { useState } from 'react'
import { Clock, Gauge, Users, Package, Baby, Brain, Handshake, LifeBuoy, Sparkles, Camera, Heart } from 'lucide-react'
import Modal from './Modal'
import { ELF, QUESTIONS } from '../data'
import { Elf } from './Illustrations'
import type { Activity, State } from '../types'

const Row = ({ icon, label, children }: { icon: JSX.Element; label: string; children: React.ReactNode }) => (
  <div className="flex gap-3 bg-pine/5 rounded-2xl p-3"><div className="text-xred mt-1">{icon}</div><div><b className="font-display">{label}</b><p>{children}</p></div></div>
)

export default function ActivityView({ a, s, setS, onClose, onAlbum }: { a: Activity; s: State; setS: (f: (s: State) => State) => void; onClose: () => void; onAlbum: () => void }) {
  const [reveal, setReveal] = useState(s.started[a.id] || s.done[a.id])
  const done = s.done[a.id]
  const set = (k: 'started' | 'done', v: boolean) => setS(x => ({ ...x, [k]: { ...x[k], [a.id]: v } }))
  return (
    <Modal onClose={onClose} title={a.title}>
      {!reveal ? (
        <div className="text-center py-8">
          <div className="text-8xl pop">🎁</div>
          <div className="w-24 mx-auto mt-4 wiggle"><Elf /></div>
          <p className="text-xl mt-4 font-bold">{ELF[a.id % ELF.length]}</p>
          <button className="btn-red mt-6" onClick={() => setReveal(true)}>Abrir o presente!</button>
        </div>
      ) : (
        <div className="space-y-3 pt-2">
          <div className="text-center pr-8"><div className="text-6xl pop">{a.emoji}</div><h2 className="text-3xl font-bold text-xred">{a.title}</h2></div>
          <p className="bg-gold/30 rounded-2xl p-3"><span className="inline-block w-8 align-middle"><Elf /></span> <i>{ELF[a.id % ELF.length]}</i></p>
          <p className="text-lg">{a.desc}</p>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <Row icon={<Clock size={18} />} label="Duração">{a.time}</Row>
            <Row icon={<Gauge size={18} />} label="Nível">{a.level}</Row>
            <Row icon={<Users size={18} />} label="Pessoas">{a.people}</Row>
          </div>
          <h3 className="text-xl font-bold">Passo a passo</h3>
          <ol className="list-decimal pl-6 space-y-1">{a.steps.map((t, i) => <li key={i}>{t}</li>)}</ol>
          <Row icon={<Package size={18} />} label="Materiais">{a.materials.join(', ')}</Row>
          <Row icon={<Baby size={18} />} label="Para os 7 anos">{a.kid7}</Row>
          <Row icon={<Brain size={18} />} label="Desafio dos 11 anos">{a.kid11}</Row>
          <Row icon={<Handshake size={18} />} label="Desafio dos irmãos">{a.joint}</Row>
          <Row icon={<LifeBuoy size={18} />} label="Sem os materiais?">{a.alt}</Row>
          {a.learn && <Row icon={<Sparkles size={18} />} label="O que vamos aprender">{a.learn}</Row>}
          {a.keep && <Row icon={<Camera size={18} />} label="Para guardar">{a.keep}</Row>}
          <Row icon={<Heart size={18} />} label="Pergunta para recordar daqui a 10 anos">{QUESTIONS[a.id % QUESTIONS.length]}</Row>
          <div className="flex flex-wrap gap-3 justify-center pt-2">
            {!s.started[a.id] && !done && <button className="btn-gold" onClick={() => set('started', true)}>Estamos prontos para a missão!</button>}
            {!done && s.started[a.id] && <button className="btn-red" onClick={() => set('done', true)}>Missão cumprida!</button>}
            {done && <><p className="w-full text-center text-2xl pop">⭐ Missão cumprida! ⭐</p><button className="btn-gold" onClick={() => { onClose(); onAlbum() }}>Guardar no álbum</button></>}
          </div>
        </div>
      )}
    </Modal>
  )
}
