// Melodia "Jingle Bells" (domínio público) sintetizada no navegador: sem ficheiros nem APIs externas.
const E = 329.63, G = 392, C = 261.63, D = 293.66, F = 349.23
const N: [number, number][] = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],[F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[G,1],[G,1],[F,1],[D,1],[C,4],[0,2]]
let ctx: AudioContext | null = null, timer: number | undefined, on = false
export const musicOn = () => on
export function startMusic() {
  if (on) return
  on = true
  const AC = window.AudioContext || (window as any).webkitAudioContext
  ctx = ctx || new AC(); ctx.resume()
  let i = 0
  const step = () => {
    if (!on || !ctx) return
    const [f, b] = N[i++ % N.length]
    if (f) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime
      o.type = 'triangle'; o.frequency.value = f
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + b * 0.3)
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + b * 0.32)
    }
    timer = window.setTimeout(step, b * 300)
  }
  step()
}
export function stopMusic() { on = false; clearTimeout(timer) }
