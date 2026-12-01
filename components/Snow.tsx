export default function Snow() {
  return <div aria-hidden>{Array.from({ length: 28 }, (_, i) => (
    <span key={i} className="flake" style={{ left: `${(i * 37) % 100}%`, fontSize: 10 + (i % 5) * 4, animationDuration: `${8 + (i % 7) * 2}s`, animationDelay: `${-(i % 9)}s`, opacity: 0.6 }}>❄</span>
  ))}</div>
}
