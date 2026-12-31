import { useEffect, useRef, useState } from 'react'
import { Icon } from './ui'

const LOOP = 8 // seconds: hold, walk, hold
const HOLD = 0.16
const FAR = 4
const NEAR = 1.3

/** Loop time (0-1) to distance along the path (0-1), easing in and out like the real move. */
function travel(t: number) {
  const x = Math.min(1, Math.max(0, (t - HOLD) / (1 - 2 * HOLD)))
  return x * x * (3 - 2 * x)
}

export function PushInAnimation({ compact = false }: { compact?: boolean }) {
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [view, setView] = useState<'above' | 'side'>('side')
  const last = useRef(0)

  useEffect(() => {
    if (!playing) return
    let id = requestAnimationFrame(function step(now) {
      const dt = last.current ? Math.min(0.1, (now - last.current) / 1000) : 0
      last.current = now
      setT((v) => (v + dt / LOOP) % 1)
      id = requestAnimationFrame(step)
    })
    return () => { cancelAnimationFrame(id); last.current = 0 }
  }, [playing])

  const p = travel(t)
  const phase = t < HOLD ? 'Hold still' : t > 1 - HOLD ? 'Hold the end frame' : 'Walk in'

  return (
    <figure className={`anim${compact ? ' compact' : ''}`}>
      <Viewfinder p={p} phase={phase} />
      {!compact && (view === 'above' ? <Above p={p} /> : <Side p={p} />)}
      <figcaption>
        <button className="iconbtn" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'}>
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <input type="range" min="0" max="1" step="0.005" value={t} aria-label="Position in the move"
          onChange={(e) => { setPlaying(false); setT(Number(e.target.value)) }} />
        {!compact && (
          <div className="seg" role="group" aria-label="View">
            <button aria-pressed={view === 'side'} onClick={() => setView('side')}>Side</button>
            <button aria-pressed={view === 'above'} onClick={() => setView('above')}>Above</button>
          </div>
        )}
      </figcaption>
    </figure>
  )
}

/** What the camera sees. Sizes follow real perspective: the near subject grows faster than the background. */
function Viewfinder({ p, phase }: { p: number; phase: string }) {
  const d = FAR + (NEAR - FAR) * p
  const s = NEAR / d
  const bg = (NEAR + 5) / (d + 5)
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label="Camera view: a person in a doorway grows as the camera moves in">
      <rect width="320" height="180" fill="#2a201a" />
      <g transform={`translate(160 84) scale(${bg})`}>
        <rect x="-190" y="-120" width="380" height="186" fill="url(#p-wall)" />
        <rect x="-190" y="66" width="380" height="120" fill="url(#p-ground)" />
        <rect x="-52" y="-62" width="104" height="128" fill="url(#p-lamp)" />
        <rect x="-140" y="-44" width="52" height="52" fill="#8a5c38" />
        <rect x="88" y="-44" width="52" height="52" fill="#8a5c38" />
      </g>
      <g transform={`translate(160 84) scale(${s})`} fill="#101614">
        <circle cx="0" cy="-26" r="25" />
        <path d="M-46 120V48a34 34 0 0 1 34-34h24a34 34 0 0 1 34 34v72z" />
      </g>
      <g stroke="#fff" strokeOpacity=".35" strokeWidth="1">
        <path d="M106.7 0V180M213.3 0V180M0 60H320M0 120H320" />
      </g>
      <circle cx="18" cy="18" r="6" fill="#ff4d4d" />
      <text x="30" y="23" fill="#fff" fontSize="14" fontWeight="700">{phase}</text>
    </svg>
  )
}

function Side({ p }: { p: number }) {
  const x = 48 + p * 150
  const stride = p * 6 * Math.PI // six short steps
  const swing = p > 0.001 && p < 0.999 ? 1 : 0.35
  const hip = { x, y: 82 }
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="Side view: you walk with bent knees and the camera stays at one height">
      <path d="M0 132H320" stroke="var(--line)" strokeWidth="2" />
      <path d="M76 58H232" stroke="var(--pan)" strokeWidth="3" strokeDasharray="7 6" />
      <text x="76" y="17" fontSize="13" fontWeight="700" fill="var(--ink)">Camera stays at one height</text>
      <Leg hip={hip} dx={Math.sin(stride) * 17 * swing} lift={Math.max(0, Math.cos(stride)) * 5 * (swing === 1 ? 1 : 0)} o={0.5} />
      <Leg hip={hip} dx={-Math.sin(stride) * 17 * swing} lift={Math.max(0, -Math.cos(stride)) * 5 * (swing === 1 ? 1 : 0)} o={1} />
      <g stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d={`M${hip.x} ${hip.y}L${x + 5} 50`} />
        <path d={`M${x + 5} 54L${x + 11} 70L${x + 25} 72`} strokeWidth="5" />
        <path d={`M${x + 26} 84V64`} stroke="var(--roll)" strokeWidth="5" />
      </g>
      <circle cx={x + 7} cy="36" r="9" fill="var(--ink)" />
      <rect x={x + 18} y="51" width="17" height="13" rx="2" fill="var(--pan)" />
      <rect x={x + 35} y="54" width="6" height="7" fill="var(--pan)" />
      <g fill="var(--tilt)"><circle cx="284" cy="42" r="10" /><path d="M270 132V72a14 14 0 0 1 28 0v60z" /></g>
    </svg>
  )
}

/** Two-segment leg: the knee is solved so it always bends forward. */
function Leg({ hip, dx, lift, o }: { hip: { x: number; y: number }; dx: number; lift: number; o: number }) {
  const L = 28
  const fx = hip.x + dx
  const fy = 129 - lift
  const vx = fx - hip.x
  const vy = fy - hip.y
  const d = Math.min(2 * L - 0.1, Math.hypot(vx, vy))
  const h = Math.sqrt(L * L - (d / 2) ** 2)
  const kx = hip.x + vx / 2 + (vy / d) * h
  const ky = hip.y + vy / 2 - (vx / d) * h
  return (
    <path d={`M${hip.x} ${hip.y}L${kx} ${ky}L${fx} ${fy}h8`} fill="none" stroke="var(--ink)" strokeOpacity={o}
      strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  )
}

function Above({ p }: { p: number }) {
  const x = 48 + p * 150
  return (
    <svg viewBox="0 0 320 150" role="img" aria-label="View from above: a straight line from you to the subject">
      <text x="48" y="17" fontSize="13" fontWeight="700" fill="var(--ink)">Walk one straight line</text>
      <path d="M48 80H262" stroke="var(--pan)" strokeWidth="3" strokeDasharray="7 6" />
      <path d={`M${x + 36} 80L286 46V114Z`} fill="var(--pan)" opacity=".18" />
      <ellipse cx={x} cy="80" rx="10" ry="19" fill="var(--ink)" />
      <path d={`M${x} 65L${x + 22} 77M${x} 95L${x + 22} 83`} stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
      <rect x={x + 19} y="71" width="13" height="18" rx="2" fill="var(--pan)" />
      <rect x={x + 32} y="76" width="7" height="8" fill="var(--pan)" />
      <ellipse cx="284" cy="80" rx="10" ry="19" fill="var(--tilt)" />
    </svg>
  )
}
