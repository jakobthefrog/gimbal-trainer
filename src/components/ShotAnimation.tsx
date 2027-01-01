import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Figure, TopFigure } from './art/figure'
import { HI, W } from './art/shapes'
import { Blades, Leaves } from './art/skills'
import { Glow, INK, Peaks, Person, Pine, Runner, Tower, p as paint } from './art/scenery'
import { Field, Floor } from './art/shots'
import { Icon } from './ui'

const LOOP = 8 // seconds: hold, move, hold
const HOLD = 0.16
const STEPS = 6 * Math.PI // six short steps
const SAND = '#f6dcb4'

/** p is the distance along the move (0 to 1), t the loop time (0 to 1), alt the second choice of the shot's own switch. */
type At = { p: number; t: number; alt: boolean }
type Draw = (a: At) => ReactNode
type Shot = {
  /** Shown over the picture during the move. */
  doing: string
  /** What the camera films, for screen readers. */
  films: string
  film: Draw; side?: Draw; above?: Draw
  /** Never holds still: the move runs through the whole loop. */
  endless?: boolean
  /** A switch to compare two ways: its name, then the two choices. */
  compare?: [string, string, string]
}

/** Distance of the camera to the subject, near and far, in metres. Sizes follow real perspective. */
const zoom = (d: number, behind: number) => ({ near: 1.3 / d, far: (1.3 + behind) / (d + behind) })
/** Side and above views share one 320 x 150 canvas. */
const Ground = ({ sky, x, children }: { sky?: string; x?: number; children: ReactNode }) => <><svg viewBox="0 130 240 112" width="320" height="150" preserveAspectRatio="none"><Field sky={sky} x={x} /></svg>{children}</>
const Plan = ({ children }: { children: ReactNode }) => <><svg viewBox="0 90 240 112" width="320" height="150" preserveAspectRatio="none"><Floor>{null}</Floor></svg>{children}</>
const Note = ({ children, x = 14 }: { children: string; x?: number }) => <text x={x} y="21" fontSize="13" fontWeight="700" fill={W} stroke="#0b0c0e" strokeOpacity=".55" strokeWidth="3" paintOrder="stroke">{children}</text>
const Level = ({ x1, x2, y = 58 }: { x1: number; x2: number; y?: number }) => <path d={`M${x1} ${y}H${x2}`} stroke={HI} strokeWidth="2.5" strokeDasharray="7 6" strokeLinecap="round" />
const Cone = ({ x, y, a = 0, l = 130, w = 36 }: { x: number; y: number; a?: number; l?: number; w?: number }) => <path transform={`translate(${x} ${y}) rotate(${a})`} d={`M0 0L${l} ${-w}V${w}z`} fill={W} opacity=".18" />
/** Cover scenery is 240 wide. Every other tile is mirrored, so the edges meet. */
const Wide = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <g transform={`translate(${x} ${y}) scale(1.34)`}>{[-1, 0, 1, 2, 3].map((i) => <g key={i} transform={i % 2 ? `translate(${i * 240 + 240} 0) scale(-1 1)` : `translate(${i * 240} 0)`}>{children}</g>)}</g>
const mod = (a: number, n: number) => ((a % n) + n) % n

const Mountains = ({ s = 1, x = 0 }: { s?: number; x?: number }) => <><rect width="320" height="180" fill={paint('dawn')} /><g transform={`translate(160 100) scale(${s}) translate(-160 -100)`}><Glow x={250 + x} y={60} r={70} /><Wide x={x} y={-130}><Peaks c={['#b9a79c', '#8a8686', '#565f66', '#2b3238']} /></Wide></g></>

const SHOTS: Record<string, Shot> = {
  'smooth-walk': {
    doing: 'Walk', films: 'the picture stays level with soft knees and bounces with stiff legs', endless: true, compare: ['Legs', 'Soft', 'Stiff'],
    film: ({ t, alt }) => {
      const a = t * 8 * Math.PI, up = alt ? Math.abs(Math.cos(a)) * 15 - 8 : 0, s = 1 + t * 0.35
      return <g transform={`translate(0 ${up})`}><g transform="translate(0 -20) scale(1 1.2)"><Mountains s={1 + t * 0.06} /></g><rect y="128" width="320" height="90" fill={paint('ground')} /><path d="M148 128H172L270 220H50z" fill="#d9b777" opacity=".7" /><Person x={160} y={140 + t * 12} h={64 * s} /></g>
    },
    side: ({ t, alt }) => {
      const a = t * 8 * Math.PI, x = -20 + t * 350, up = alt ? Math.abs(Math.cos(a)) * 8 : 0
      const trail = Array.from({ length: 90 }, (_, i) => i * 4).filter((d) => d <= x + 24)
      return <Ground><path d={`M${trail.map((d) => `${d} ${57 - (alt ? 6 + Math.abs(Math.cos(((d - 4) / 350) * 8 * Math.PI)) * 8 : 0)}`).join('L')}`} stroke={alt ? '#ff8a70' : HI} strokeWidth="3" fill="none" /><Figure x={x} y={136} rig stride={15} t={a} bend={alt ? 0 : 1} up={up} /><Note>{alt ? 'Stiff legs: the camera bounces' : 'Soft knees: one level line'}</Note></Ground>
    },
  },
  'static-hold': {
    doing: 'Hold still', films: 'the frame never moves while a person walks through it', endless: true,
    film: ({ t }) => <><Mountains /><rect y="128" width="320" height="60" fill={paint('ground')} /><g transform={`translate(${-30 + t * 40} 30)`} fill={W} opacity=".6"><ellipse cx="90" cy="12" rx="34" ry="6" /><ellipse cx="108" cy="7" rx="20" ry="6" /></g><Figure x={-30 + t * 380} y={164} k={0.95} stride={15} t={t * 10 * Math.PI} bend={0.2} /></>,
    side: ({ t }) => <Ground><Level x1={124} x2={310} y={52} /><Figure x={80} y={136} rig apart={13} bend={0.5} /><Figure x={170 + t * 180} y={134} k={0.8} stride={15} t={t * 10 * Math.PI} bend={0.2} /><Note>Feet apart, trigger held, breathe out</Note></Ground>,
  },
  'push-in': {
    doing: 'Walk in', films: 'a person in a doorway grows as the camera moves in',
    film: ({ p }) => {
      const z = zoom(4 - 2.7 * p, 5)
      return (
        <>
          <rect width="320" height="180" fill="#2a201a" />
          <g transform={`translate(160 84) scale(${z.far})`}>
            <rect x="-230" y="-130" width="460" height="196" fill={paint('wall')} /><rect x="-230" y="66" width="460" height="140" fill={paint('ground')} /><rect x="-52" y="-62" width="104" height="128" fill={paint('lamp')} /><path d="M-52 66H52L90 150H-90z" fill="#ffdf9c" opacity=".25" />
            {[-140, 88].map((x) => <rect key={x} x={x} y="-44" width="52" height="52" fill="#8a5c38" stroke="#1a1613" strokeWidth="4" />)}
          </g>
          <g transform={`translate(160 84) scale(${z.near})`}><Person x={0} y={150} h={205} /></g>
        </>
      )
    },
    side: ({ p }) => <Ground sky="dawn"><Level x1={72} x2={256} /><Figure x={46 + p * 150} y={136} rig stride={p > 0 && p < 1 ? 12 : 0} t={p * STEPS} /><Person x={286} y={136} h={92} /><Note>Camera stays at one height</Note></Ground>,
    above: ({ p }) => <Plan><Level x1={40} x2={262} y={80} /><Cone x={70 + p * 150} y={80} /><TopFigure x={40 + p * 150} y={80} rig /><TopFigure x={286} y={80} body={180} f={SAND} /><Note>Walk one straight line</Note></Plan>,
  },
  'pull-out': {
    doing: 'Step back', films: 'a person gets smaller and mountains appear around them',
    film: ({ p }) => {
      const z = zoom(1.3 + 4.2 * p, 14)
      return <><Mountains s={z.far * 1.25} /><rect y={100 + 30 * z.near} width="320" height="120" fill={paint('ground')} /><g transform={`translate(160 84) scale(${z.near})`}><Person x={0} y={150} h={205} /></g></>
    },
    side: ({ p }) => <Ground sky="dawn"><Level x1={54} x2={250} /><Figure x={196 - p * 150} y={136} rig back stride={p > 0 && p < 1 ? 12 : 0} t={-p * STEPS} /><Person x={286} y={136} h={92} /><Note>Toes first, camera at one height</Note></Ground>,
    above: ({ p }) => <Plan><Level x1={40} x2={262} y={80} /><Cone x={220 - p * 150} y={80} /><TopFigure x={190 - p * 150} y={80} rig /><TopFigure x={286} y={80} body={180} f={SAND} /><Note>Back up along one straight line</Note></Plan>,
  },
  pan: {
    doing: 'Turn', films: 'a mountain view slides past and stops on a person',
    film: ({ p }) => <><Mountains x={-p * 420} /><Person x={590 - p * 420} y={158} h={74} /><Tower x={130 - p * 420} y={94} w={34} h={62} lit={0.3} /></>,
    above: ({ p }) => <Plan><Cone x={150} y={100} a={-150 + p * 125} /><TopFigure x={150} y={100} k={1.15} rig feet={-25} body={-115 + p * 90} aim={-150 + p * 125} /><circle cx="270" cy="44" r="10" fill={SAND} /><rect x="20" y="30" width="18" height="18" fill="#a9703c" /><Note x={80}>Feet point at the end frame</Note></Plan>,
  },
  'tilt-reveal': {
    doing: 'Lean back', films: 'the camera looks up from the door of a tower to its top',
    film: ({ p }) => (
      <g transform={`translate(0 ${p * 300})`}>
        <rect y="-460" width="320" height="700" fill={paint('day')} /><Glow x={270} y={-240} r={80} /><path d="M160 -290V-236" stroke="#16233a" strokeWidth="5" />
        <path d="M70 140L112 -240H208L250 140z" fill={paint('tower')} />
        {Array.from({ length: 13 }, (_, r) => { const y = -218 + r * 25, w = 84 + r * 10.5; return [0, 1, 2, 3, 4].map((c) => (r * 5 + c) * 29 % 7 < 4 && <rect key={`${r}-${c}`} x={160 - w / 2 + (c * w) / 5 + 3} y={y} width={w / 7} height="14" fill={(r + c) % 3 ? '#ffd58a' : '#8fd3ef'} opacity=".75" />) })}
        <rect y="140" width="320" height="80" fill="#8f8474" /><rect x="138" y="96" width="44" height="46" fill={paint('lamp')} /><Person x={96} y={158} h={62} />
      </g>
    ),
    side: ({ p }) => <Ground sky="day"><Tower x={262} y={-40} w={50} h={176} lit={0.25} s={3} /><path d={`M118 54L264 ${104 - p * 92}`} stroke={HI} strokeWidth="2.5" strokeDasharray="7 6" /><Figure x={84} y={136} rig apart={9} bend={0.4} handle={10 - 38 * p} cam={18 - 40 * p} /><Note>Top of the handle comes toward you</Note></Ground>,
  },
  'side-tracking': {
    doing: 'Walk beside them', films: 'a walker stays in place while trees slide past', endless: true,
    film: ({ t }) => (
      <>
        <rect width="320" height="180" fill={paint('gold')} /><Glow x={160} y={90} r={110} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={mod(i * 50 - t * 100, 450) - 50} width="11" height="150" fill="#b06f35" />)}
        <rect y="142" width="320" height="40" fill={paint('ground')} /><Figure x={138} y={166} k={1.2} stride={15} t={t * 12 * Math.PI} bend={0.2} />
        {[0, 1].map((i) => <rect key={i} x={mod(i * 260 - t * 1040, 520) - 60} width="44" height="180" fill="#1d130c" />)}
      </>
    ),
    above: ({ t }) => { const x = 40 + t * 220; return <Plan><Level x1={20} x2={300} y={122} /><Level x1={20} x2={300} y={42} /><Cone x={x} y={104} a={-90} l={80} w={34} /><TopFigure x={x} y={122} rig aim={-90} /><TopFigure x={x} y={42} f={SAND} />{[90, 180, 270].map((c) => <circle key={c} cx={c} cy="80" r="7" fill="#4b3322" stroke="#8a5c38" strokeWidth="2" />)}<Note>Same speed, two parallel lines</Note></Plan> },
  },
  follow: {
    doing: 'Keep the gap', films: 'a person seen from behind stays the same size while trees pass on both sides', endless: true,
    film: ({ t }) => (
      <>
        <rect width="320" height="180" fill={paint('mist')} /><Glow x={160} y={78} r={80} /><rect y="92" width="320" height="90" fill={paint('moss')} /><path d="M152 92H168L270 182H50z" fill="#d5c79f" opacity=".8" />
        {Array.from({ length: 7 }, (_, i) => 1 + mod(i * 1.5 - t * 6, 10.5)).sort((a, b) => b - a).map((d) => <g key={d.toFixed(3)} transform={`translate(160 88) scale(${2.2 / d})`} opacity={Math.min(1, (11.5 - d) / 2)}><Pine x={-130} y={46} h={150} f="#1b2c23" /><Pine x={140} y={46} h={170} f="#1b2c23" /></g>)}
        <Person x={160 + Math.sin(t * 12 * Math.PI) * 1.5} y={158} h={92} />
      </>
    ),
    side: ({ t }) => { const x = 30 + t * 170, a = t * 12 * Math.PI; return <Ground x={120}><Figure x={x} y={134} rig stride={13} t={a} /><Figure x={x + 90} y={134} bend={0.2} stride={15} t={a + 1} f={INK} /><path d={`M${x + 8} 141H${x + 92}`} stroke={HI} strokeWidth="3" strokeLinecap="round" /><Note>The gap never changes</Note></Ground> },
  },
  lead: {
    doing: 'Back up', films: 'a person walks toward the camera and stays the same size while the trees move away', endless: true,
    film: ({ t }) => (
      <>
        <rect width="320" height="180" fill={paint('dawn')} /><Glow x={160} y={78} r={80} /><rect y="92" width="320" height="90" fill="#8a7a66" /><path d="M152 92H168L270 182H50z" fill="#cdbb9c" />
        {Array.from({ length: 7 }, (_, i) => 1 + mod(i * 1.5 + t * 6, 10.5)).sort((a, b) => b - a).map((d) => <g key={d.toFixed(3)} transform={`translate(160 88) scale(${2.2 / d})`} opacity={Math.min(1, (11.5 - d) / 2)}><Pine x={-130} y={46} h={150} f="#33463a" /><Pine x={140} y={46} h={170} f="#33463a" /></g>)}
        <g transform={`translate(0 ${Math.abs(Math.sin(t * 12 * Math.PI)) * -2})`}><Person x={160} y={176} h={124} rim={SAND} /><circle cx="160" cy="63" r="7" fill="#d9a07c" /><path d="M152.5 62Q152 53 160 53T167.5 62Q160 57 152.5 62" fill={INK} /></g>
      </>
    ),
    side: ({ t }) => { const x = 210 - t * 170, a = t * 12 * Math.PI; return <Ground sky="dawn"><Figure x={x} y={134} rig back stride={12} t={-a} /><g transform={`translate(${(x + 88) * 2} 0) scale(-1 1)`}><Figure x={x + 88} y={134} bend={0.2} stride={14} t={a} /></g><path d={`M${x + 8} 141H${x + 82}`} stroke={HI} strokeWidth="3" strokeLinecap="round" /><Note>You go backward at their speed</Note></Ground> },
  },
  orbit: {
    doing: 'Circle them', films: 'a person stays in the middle while the mountains turn behind them',
    film: ({ p }) => <><Mountains x={(p - 1) * 420} />{[90, 420, 640].map((x) => <rect key={x} x={x + (p - 1) * 420} y="92" width="9" height="46" fill="#3c3530" />)}<Person x={160} y={168} h={120} /></>,
    above: ({ p }) => { const a = 165 - p * 120, r = (a * Math.PI) / 180, x = 160 + Math.cos(r) * 92, y = 34 + Math.sin(r) * 92; return <Plan><circle cx="160" cy="34" r="92" fill="none" stroke={HI} strokeWidth="2.5" strokeDasharray="7 6" /><circle cx="160" cy="34" r="11" fill={SAND} /><TopFigure x={x} y={y} k={0.95} rig aim={(Math.atan2(34 - y, 160 - x) * 180) / Math.PI} body={(Math.atan2(34 - y, 160 - x) * 180) / Math.PI} /><Note>Same distance all the way</Note></Plan> },
  },
  'foreground-reveal': {
    doing: 'Slide out', films: 'dark leaves slide away and uncover a person by a lake',
    film: ({ p }) => <><Mountains x={-p * 24} /><rect y="130" width="320" height="60" fill={paint('water')} /><Person x={222 - p * 40} y={166} h={92} /><g transform="translate(0 -60) scale(1.1)"><Leaves x={205 - p * 250} /></g></>,
    above: ({ p }) => { const x = 86 + p * 110; return <Plan><Level x1={60} x2={240} y={122} /><Cone x={x} y={104} a={-90} l={92} w={30} /><circle cx="86" cy="70" r="24" fill="#2f4a35" /><circle cx="86" cy="70" r="8" fill="#5f3a20" /><TopFigure x={x} y={122} rig aim={-90} body={-90} /><TopFigure x={200} y={28} body={90} f={SAND} /><Note x={130}>Step straight sideways</Note></Plan> },
  },
  'low-angle': {
    doing: 'Creep forward', films: 'grass rushes past the lens below a tall person',
    film: ({ p }) => <><rect width="320" height="180" fill={paint('gold')} /><Glow x={160} y={110} r={120} /><rect y="146" width="320" height="40" fill={paint('grass')} /><Person x={160} y={154 + p * 14} h={92 + p * 52} />{[0, 1, 2].map((i) => { const d = mod(i / 3 + p * 1.6, 1); return <g key={i} transform={`translate(160 ${150 + d * 52}) scale(${1.4 + d * 1.6}) translate(-120 -240)`} opacity={Math.min(1, d * 4, (1 - d) * 6)}><Blades y={244} /></g> })}</>,
    side: ({ p }) => <Ground><Level x1={70} x2={262} y={96} /><Figure x={42 + p * 130} y={136} rig bend={2.6} handle={62} drop={14} stride={p > 0 && p < 1 ? 11 : 0} t={p * STEPS} /><Person x={286} y={136} h={92} /><Note>Hips low, handle tipped forward</Note></Ground>,
  },
  'rise-descend': {
    doing: 'Rise', films: 'the camera rises from behind a wall and a wide view opens',
    film: ({ p }) => <><g transform={`translate(0 ${-16 + p * 14})`}><Mountains /></g><rect y={118 + p * 12} width="320" height="120" fill={paint('grass')} /><path d={`M150 ${118 + p * 12}H166L230 260H60z`} fill="#d9b777" opacity={0.8 * p} /><Person x={196} y={140 + p * 6} h={44} /><g transform={`translate(0 ${34 + p * 150})`}><rect width="320" height="260" fill="#6d4a33" /><path d="M0 0H320M0 24H320M0 48H320M0 72H320M0 96H320M0 120H320M40 0V24M120 0V24M200 0V24M280 0V24M80 24V48M160 24V48M240 24V48M40 48V72M120 48V72M200 48V72M280 48V72M80 72V96M160 72V96M240 72V96" stroke="#4a3022" strokeWidth="3" /></g></>,
    side: ({ p }) => { const legs = Math.min(1, p * 1.6), arms = Math.max(0, (p - 0.45) / 0.55); return <Ground><path d="M150 136V112" stroke={HI} strokeWidth="2.5" strokeDasharray="7 6" /><path d="M150 112V34" stroke={HI} strokeWidth="2.5" strokeDasharray="7 6" strokeLinecap="round" /><rect x="196" y="78" width="16" height="58" fill="#6d4a33" /><Figure x={92} y={138} rig apart={10} bend={2.9 - legs * 2.8} drop={-16 * arms} /><Note>{p < 0.5 ? 'Legs first' : 'Then arms'}</Note></Ground> },
  },
  'parallax-slide': {
    doing: 'Slide', films: 'a near post rushes past, a person moves slowly and the mountains hardly move',
    film: ({ p }) => <><Mountains x={-p * 10} /><rect y="128" width="320" height="60" fill={paint('moss')} />{[40, 130, 250, 340].map((x) => <Pine key={x} x={x - p * 40} y={134} h={46} f="#3d5547" />)}<Person x={206 - p * 86} y={160} h={82} />{[290, 620].map((x) => <rect key={x} x={x - p * 380} width="34" height="180" fill="#101a15" />)}</>,
    above: ({ p }) => { const x = 80 + p * 130; return <Plan><Level x1={60} x2={240} y={126} /><Cone x={x} y={108} a={-90} l={96} w={32} /><rect x="138" y="84" width="10" height="10" fill="#a9703c" /><circle cx="150" cy="48" r="10" fill={SAND} /><TopFigure x={x} y={126} rig aim={-90} body={-90} /><Note>The camera never turns</Note></Plan> },
  },
  vertical: {
    doing: 'Walk in', films: 'a tall frame with a person in front of a tower',
    film: ({ p }) => <><rect width="320" height="180" fill={paint('day')} /><g transform={`translate(160 120) scale(${0.62 + p * 0.12}) translate(-160 -120)`}><Tower x={126} y={-40} w={68} h={190} lit={0.3} s={3} /><Tower x={72} y={40} w={50} h={110} lit={0.3} s={5} /><Tower x={198} y={26} w={50} h={124} lit={0.3} s={7} /></g><rect y="134" width="320" height="50" fill="#8f8474" /><Person x={160} y={150 + p * 16} h={62 + p * 48} /><path fillRule="evenodd" fill="#0b0c0e" opacity=".78" d="M0 0H320V180H0zM109 0V180H211V0z" /><path d="M109 0V180M211 0V180" stroke={W} strokeWidth="2" /></>,
    side: ({ p }) => <Ground sky="dawn"><Level x1={72} x2={256} /><Figure x={46 + p * 130} y={136} rig stride={p > 0 && p < 1 ? 12 : 0} t={p * STEPS} /><Person x={286} y={136} h={92} /><Note>Same steps, tall picture</Note></Ground>,
  },
  'slow-motion': {
    doing: 'Same jump', films: 'a runner leaps over water, at a quarter of the speed or at normal speed', endless: true, compare: ['Speed', '1/4', 'Normal'],
    film: ({ t, alt }) => {
      const j = alt ? mod(t * 4, 1) : t, h = Math.sin(j * Math.PI)
      return <><rect width="320" height="180" fill={paint('gold')} /><Glow x={160} y={112} r={120} /><path d="M0 132H70V180H0zM250 132H320V180H250z" fill="#2a1c12" /><rect x="70" y="142" width="180" height="40" fill={paint('water')} /><g transform={`rotate(${-12 + j * 22} ${20 + j * 280} ${100 - h * 40})`}><Runner x={20 + j * 280} y={138 - h * 40} h={76} /></g>{[0, 1, 2, 3, 4, 5].map((i) => { const q = Math.max(0, j - 0.12) * 1.15; return <circle key={i} cx={66 + i * 7 + q * (30 + i * 16)} cy={142 - Math.sin(Math.min(1, q) * Math.PI) * (26 + ((i * 17) % 22))} r={2.5} fill={W} opacity={q > 0 && q < 1 ? 0.85 : 0} /> })}</>
    },
  },
}
export const hasAnimation = (id: string) => id in SHOTS

/** Loop time to distance, easing in and out like the real move. */
function travel(t: number) {
  const x = Math.min(1, Math.max(0, (t - HOLD) / (1 - 2 * HOLD)))
  return x * x * (3 - 2 * x)
}

export function ShotAnimation({ id, compact = false }: { id: string; compact?: boolean }) {
  const shot = SHOTS[id]
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const [t, setT] = useState(calm ? 0.5 : 0)
  const [playing, setPlaying] = useState(!calm)
  const [above, setAbove] = useState(!shot?.side)
  const [alt, setAlt] = useState(false)
  const last = useRef(0)

  useEffect(() => {
    if (!playing) return
    let frame = requestAnimationFrame(function step(now) {
      const dt = last.current ? Math.min(0.1, (now - last.current) / 1000) : 0
      last.current = now
      setT((v) => (v + dt / LOOP) % 1)
      frame = requestAnimationFrame(step)
    })
    return () => { cancelAnimationFrame(frame); last.current = 0 }
  }, [playing])

  if (!shot) return null
  const at = { p: shot.endless ? t : travel(t), t, alt }
  const phase = shot.endless || (t >= HOLD && t <= 1 - HOLD) ? shot.doing : t < HOLD ? 'Hold still' : 'Hold the end frame'
  const person = above ? shot.above : shot.side
  const pair = (label: string, on: boolean, set: (v: boolean) => void, no: string, yes: string) => (
    <div className="seg" role="group" aria-label={label}><button aria-pressed={!on} onClick={() => set(false)}>{no}</button><button aria-pressed={on} onClick={() => set(true)}>{yes}</button></div>
  )

  return (
    <figure className={`anim${compact ? ' compact' : ''}`}>
      <svg viewBox="0 0 320 180" role="img" aria-label={`Camera view: ${shot.films}`}>
        {shot.film(at)}
        <path d="M106.7 0V180M213.3 0V180M0 60H320M0 120H320" stroke={W} strokeOpacity=".3" />
        <rect x="8" y="7" width={42 + phase.length * 6.5} height="23" rx="11.5" fill="#0b0c0e" opacity=".6" /><circle cx="21" cy="18.5" r="5" fill="#ff5b4d" /><text x="32" y="23" fill={W} fontSize="13" fontWeight="700">{phase}</text>
      </svg>
      {!compact && person && <svg viewBox="0 0 320 150" role="img" aria-label={above ? 'Your path from above' : 'You from the side'}>{person(at)}</svg>}
      <figcaption>
        <button className="iconbtn" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'}><Icon name={playing ? 'pause' : 'play'} /></button>
        <input type="range" min="0" max="1" step="0.005" value={t} aria-label="Position in the move" onChange={(e) => { setPlaying(false); setT(Number(e.target.value)) }} />
        {!compact && shot.side && shot.above && pair('View', above, setAbove, 'Side', 'Above')}
        {!compact && shot.compare && pair(shot.compare[0], alt, setAlt, shot.compare[1], shot.compare[2])}
      </figcaption>
    </figure>
  )
}
