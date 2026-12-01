import { useEffect, useState } from 'react'
import type { State } from './types'
const KEY = 'magia24:v2'
type YearData = Omit<State, 'pin' | 'team' | 'year'>
type Root = { year: number; pin: string; team: string; years: Record<number, YearData> }
const EMPTY: YearData = { done: {}, started: {}, unlocked: [], memories: {}, custom: {}, extras: [], pack: 'classico' }
const defYear = () => Math.max(2026, new Date().getFullYear())
function load(): Root {
  try {
    const v2 = localStorage.getItem(KEY); if (v2) return JSON.parse(v2)
    const v1 = localStorage.getItem('magia24:v1')
    if (v1) { const { pin, team, ...rest } = JSON.parse(v1); return { year: defYear(), pin: pin || '1234', team: team || 'Equipa Família', years: { 2026: { ...EMPTY, ...rest } } } }
  } catch { /* ignora */ }
  return { year: defYear(), pin: '1234', team: 'Equipa Família', years: {} }
}
export function useStore() {
  const [r, setR] = useState<Root>(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(r)) } catch { alert('Armazenamento cheio. Exporta uma cópia no Modo Pais e remove fotografias antigas.') } }, [r])
  const build = (x: Root): State => ({ ...EMPTY, ...x.years[x.year], pin: x.pin, team: x.team, year: x.year })
  const setS = (f: (s: State) => State) => setR(x => { const { pin, team, year, ...rest } = f(build(x)); return { ...x, pin, team, years: { ...x.years, [x.year]: rest } } })
  const api = { root: r, setYear: (y: number) => setR(x => ({ ...x, year: y })) }
  return [build(r), setS, api] as const
}
export function isOpen(d: number, s: State, now = new Date()) {
  if (s.unlocked.includes(d)) return true
  const y = now.getFullYear()
  if (y > s.year) return true
  return y === s.year && now.getMonth() === 11 && now.getDate() >= d
}
export function resizePhoto(file: File, max = 800): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onerror = () => rej()
    r.onload = () => {
      const img = new Image()
      img.onerror = () => rej()
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
        res(c.toDataURL('image/jpeg', 0.7))
      }
      img.src = r.result as string
    }
    r.readAsDataURL(file)
  })
}
