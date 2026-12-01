export const Elf = () => (
  <svg viewBox="0 0 64 64" role="img" aria-label="Duende de Natal">
    <polygon points="32,2 50,26 14,26" fill="#c62828" /><circle cx="32" cy="4" r="4" fill="#fff" />
    <rect x="12" y="24" width="40" height="6" rx="3" fill="#fff" />
    <ellipse cx="14" cy="38" rx="5" ry="7" fill="#f5cfa6" /><ellipse cx="50" cy="38" rx="5" ry="7" fill="#f5cfa6" />
    <circle cx="32" cy="40" r="15" fill="#f5cfa6" />
    <circle cx="26" cy="38" r="2" fill="#222" /><circle cx="38" cy="38" r="2" fill="#222" />
    <circle cx="22" cy="44" r="3" fill="#f48fb1" opacity=".6" /><circle cx="42" cy="44" r="3" fill="#f48fb1" opacity=".6" />
    <path d="M26 45 Q32 51 38 45" stroke="#a33" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M14 64 L32 54 L50 64Z" fill="#14452f" />
  </svg>
)
export const Reindeer = () => (
  <svg viewBox="0 0 80 64" role="img" aria-label="Rena">
    <path d="M52 8 L56 20 M52 8 L46 14 M62 8 L58 20 M62 8 L68 14" stroke="#6b4226" strokeWidth="3" strokeLinecap="round" fill="none" />
    <ellipse cx="30" cy="42" rx="22" ry="12" fill="#8d5a2b" /><rect x="14" y="48" width="4" height="14" fill="#6b4226" /><rect x="40" y="48" width="4" height="14" fill="#6b4226" />
    <path d="M46 36 L56 22 L66 26 L60 38Z" fill="#8d5a2b" /><circle cx="64" cy="28" r="9" fill="#a8703a" />
    <circle cx="60" cy="25" r="1.8" fill="#222" /><circle cx="71" cy="30" r="3.5" fill="#d32f2f" className="twinkle" />
  </svg>
)
const House = ({ x, c }: { x: number; c: string }) => (
  <g transform={`translate(${x} 78)`}>
    <rect width="54" height="42" fill={c} /><polygon points="-4,0 27,-24 58,0" fill="#fffaf0" />
    <rect x="8" y="10" width="12" height="12" fill="#f4b942" className="twinkle" /><rect x="34" y="10" width="12" height="12" fill="#f4b942" className="twinkle" />
    <rect x="22" y="24" width="10" height="18" fill="#6b4226" />
  </g>
)
export const Village = () => (
  <svg viewBox="0 0 400 150" className="w-full rounded-3xl" role="img" aria-label="Vila de Natal coberta de neve" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1d3a" /><stop offset="1" stopColor="#2a4d7a" /></linearGradient></defs>
    <rect width="400" height="150" fill="url(#sk)" /><circle cx="340" cy="30" r="14" fill="#fffbe6" />
    {[[30,20],[90,40],[150,15],[220,30],[270,12],[60,60]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="1.8" fill="#fff" className="twinkle" />)}
    <path d="M0 112 Q100 90 200 110 T400 104 V150 H0Z" fill="#fff" />
    <House x={30} c="#c62828" /><House x={170} c="#2e7d32" /><House x={300} c="#8d5a2b" />
    {[[110,100],[250,104],[380,100]].map(([a, b], i) => <g key={i}><polygon points={`${a},${b - 30} ${a - 12},${b} ${a + 12},${b}`} fill="#14452f" /><circle cx={a} cy={b - 30} r="3" fill="#f4b942" className="twinkle" /></g>)}
  </svg>
)
