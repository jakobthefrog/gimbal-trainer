import type { ReactNode } from 'react'
import { HI, Lock, W, type Pt } from './shapes'

/**
 * The MT3 Pro with an R5 and a 24-105mm, drawn for this app, from the side, from behind and from above.
 * Part positions were checked against the manual (p. 2-3, 8-13, 16-17, 22-26). Proportions are approximate.
 */
export const M1 = '#dbe3ea', M2 = '#b4bfc9', M3 = '#8794a0', EDGE = '#1a222a'
export const C1 = '#20272e', C2 = '#38424b', C3 = '#5c6873', GLASS = '#9fc3e6', RED = '#ff8a70', OK = '#5cf08f'
/** The same surfaces with light on them, from paints.tsx. */
const G1 = 'url(#p-m1)', G2 = 'url(#p-m2)', G3 = 'url(#p-m3)', GC1 = 'url(#p-c1)', GC2 = 'url(#p-c2)', GG = 'url(#p-glass)'
export const D_W = 320, D_H = 220

const thin = { stroke: EDGE, strokeWidth: 1.4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
const bold = { ...thin, strokeWidth: 1.8 }
const spin = (deg: number) => ({ className: 'swing', style: { transform: `rotate(${deg}deg)` } })

/* ---------- Cameras ---------- */

/** Seen from its right side, lens to the right. */
export const SideCamera = ({ zoom = 0 }: { zoom?: number }) => (
  <g stroke={EDGE} strokeWidth="1.2" strokeLinejoin="round">
    {zoom > 0 && <rect x="70" y="-24" width={zoom + 6} height="44" fill={C3} />}
    <path d="M18 -25H30L34 -28H74V24H34L30 21H18z" fill={GC1} />
    <rect x="38" y="-28" width="15" height="52" fill={GC2} /><rect x="60" y="-28" width="9" height="52" fill={GC2} />
    <path d="M41.5 -26V22M45.5 -26V22M49.5 -26V22M63 -26V22M66 -26V22" stroke={C3} strokeWidth="1.3" />
    <path d="M32 -25V21" stroke="#d2443c" strokeWidth="1.8" />
    <rect x={74 + zoom} y="-29" width="9" height="54" rx="2" fill={GC1} /><rect x={81 + zoom} y="-25" width="3.5" height="46" rx="1.5" fill={GG} />
    <path d="M-30 -30Q-30 -34 -26 -34H-20L-16 -46H8L14 -34H16Q20 -34 20 -30V24Q20 28 16 28H-26Q-30 28 -30 24z" fill={GC1} />
    <path d="M-20 -45H-34Q-37 -45 -37 -42V-35H-20z" fill={GC2} />
    <path d="M-14 -34H18" stroke={C3} /><rect x="-10" y="-38" width="10" height="4" rx="1" fill={C3} />
    <path d="M-2 -30H16V24H-2Q4 0 -2 -30z" fill={GC2} /><rect x="-33" y="-26" width="4" height="40" rx="1" fill={C3} />
  </g>
)
/** Seen from behind. */
const BackCamera = () => (
  <g stroke={EDGE} strokeWidth="1.2" strokeLinejoin="round">
    <path d="M-32 -84Q-32 -88 -28 -88H-14L-9 -102H15L20 -88H46Q54 -88 54 -80V-34Q54 -30 50 -30H-28Q-32 -30 -32 -34z" fill={GC1} />
    <rect x="-9" y="-101" width="24" height="15" rx="3" fill={GC2} /><rect x="-4" y="-98" width="14" height="8" rx="1.5" fill={GG} />
    <rect x="-27" y="-81" width="50" height="38" rx="2" fill={C3} /><path d="M-25 -50L-11 -64L0 -55L9 -61L21 -50V-45H-25z" fill={GG} stroke="none" />
    <circle cx="38" cy="-56" r="7" fill={GC2} /><circle cx="38" cy="-56" r="2.5" fill={C3} /><circle cx="32" cy="-74" r="2.5" fill={C3} /><circle cx="42" cy="-74" r="2.5" fill={C3} /><circle cx="32" cy="-40" r="2" fill={C3} /><circle cx="42" cy="-40" r="2" fill={C3} />
  </g>
)
/** Seen from above, lens up. */
export const TopCamera = () => (
  <g stroke={EDGE} strokeWidth="1.2" strokeLinejoin="round">
    <path d="M-20 -40H24V-112H-20z" fill={GC1} /><rect x="-20" y="-78" width="44" height="14" fill={GC2} /><rect x="-20" y="-98" width="44" height="9" fill={GC2} />
    <path d="M-18 -75H22M-18 -71H22M-18 -67H22M-18 -95H22M-18 -92H22" stroke={C3} strokeWidth="1.2" /><path d="M-18 -58H22" stroke="#d2443c" strokeWidth="1.8" />
    <rect x="-22" y="-116" width="48" height="8" rx="2" fill={GC1} /><rect x="-18" y="-118" width="40" height="3.5" rx="1.5" fill={GG} />
    <path d="M-32 -38Q-32 -46 -24 -46H30L36 -54H50Q54 -54 54 -48V4Q54 8 50 8H-28Q-32 8 -32 4z" fill={GC1} />
    <path d="M-10 -44H14V8L10 14H-6L-10 8z" fill={GC2} /><rect x="26" y="-22" width="18" height="12" rx="2" fill={C3} /><circle cx="44" cy="-44" r="3.5" fill={C3} /><circle cx="-22" cy="-20" r="5" fill={C3} />
  </g>
)
/** A phone in the clamp, seen from the screen side. Centre is 0,0. */
export const Phone = ({ upright = false, clamp = true, arm = 0 }: { upright?: boolean; clamp?: boolean; arm?: number }) => (
  <g {...thin}>
    {arm > 0 && <rect x="0" y="-7" width={arm} height="14" rx="2" fill={G3} />}
    <g transform={upright ? 'rotate(90)' : undefined}>
      <rect x="-48" y="-23" width="96" height="46" rx="7" fill={GC1} /><rect x="-44" y="-19.500" width="88" height="39" rx="4" fill={GG} />
      {clamp && <><path d="M-13 -31H13V-19H-13z" fill={G2} /><path d="M-13 31H13V19H-13z" fill={G2} /></>}
    </g>
  </g>
)

/* ---------- The gimbal ---------- */

export type Part = 'tilt-motor' | 'tilt-lock' | 'tilt-arm' | 'roll-motor' | 'roll-lock' | 'roll-arm' | 'roll-lever' | 'pan-motor' | 'pan-lock' | 'pan-arm' | 'pan-lever'
  | 'base' | 'base-knob' | 'fine-knob' | 'plate' | 'plate-knob' | 'power' | 'trigger' | 'remote' | 'roller' | 'handle'
type Rig = {
  x: number; y: number; k?: number
  /** Clockwise turn of the camera on the axis this view shows. */
  rot?: number
  on?: Part[]
  o?: number
  /** Locks drawn open. All others are closed. */
  open?: ('tilt' | 'roll' | 'pan')[]
}
const paint = (on: Part[]) => (p: Part, f: string) => (on.includes(p) ? HI : f)

export const LowerPlate = ({ c = (_: Part, f: string) => f }: { c?: (p: Part, f: string) => string }) => (
  <g {...thin}><rect x="-48" y="31" width="11" height="10" rx="2" fill={c('plate-knob', G3)} /><path d="M-45 31V41M-41.500 31V41" strokeWidth="1" /><path d="M-38 33H58V39H-38z" fill={c('plate', G1)} /><path d="M-32 36H52" stroke={M3} strokeWidth="1" /></g>
)
/** The upper plate, with the small stop at the lens side. */
export const UpperPlate = () => <g {...thin}><rect x="-22" y="28" width="38" height="5" rx="1" fill={G2} /><rect x="16" y="22" width="3" height="11" rx="1" fill={G2} /></g>

/** From the camera's right side, lens to the right. -90 is lens up. */
export function Mt3({ x, y, k = 1, rot = 0, slide = 0, plate = 0, zoom = 0, pan = 0, on = [], open = [], o = 1, only, load = 'camera', legs }: Rig & {
  /** Camera and base along the tilt arm. In lens up, plus is to the right. */
  slide?: number
  /** Camera along the base. Plus is toward the lens. */
  plate?: number
  zoom?: number
  /** Everything above the handle, along the pan arm. */
  pan?: number
  only?: 'camera'
  load?: 'camera' | 'plate' | 'base' | 'none'
  legs?: boolean
}) {
  const c = paint(on)
  return (
    <g className="rig" transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
      {!only && (
        <g {...thin}>
          <path d="M-42 88H-10V108L-13 118Q-15 150 -12 190H-41Q-37 150 -39 118L-42 108z" fill={c('handle', G2)} />
          <path d="M-37 124H-16M-37 131H-16M-37 138H-16M-37 145H-16M-37 152H-16M-38 159H-15" stroke={M3} fill="none" />
          <rect x="-47" y="92" width="6" height="26" rx="2" fill={c('remote', GC2)} />
          <rect x="-31" y="93" width="14" height="14" rx="3" fill={G1} /><circle cx="-24" cy="100" r="2.500" fill={G3} />
          <circle cx="-34" cy="113" r="3.500" fill={c('power', G1)} />
          <path d="M-10 106L-3 110L-5 122L-12 118z" fill={c('trigger', G3)} />
          <rect x="-12" y="92" width="6" height="10" rx="1.500" fill={G1} /><rect x="-10.500" y={open.includes('pan') ? 97.5 : 93.5} width="5" height="3.500" fill={c('pan-lock', W)} />
          <rect x="-42" y="80" width="32" height="9" rx="2" fill={c('pan-motor', G3)} />
          {legs && <><path d="M-40 190H-13L70 206V213L-26 200L-122 213V206z" fill={G2} /><path d="M-34 194H-18L-14 218H-38z" fill={G1} /></>}
        </g>
      )}
      <g transform={`translate(${pan} 0)`}>
        {!only && <g {...thin}><path d="M-74 72H8Q12 72 12 75V78Q12 81 8 81H-74z" fill={c('pan-arm', G1)} /><path d="M-20 72L-16 66H2L4 70L-12 72z" fill={c('pan-lever', G3)} /></g>}
        <g {...spin(rot)}>
          <g transform={`translate(0 ${slide})`}>
            {(load === 'camera' || load === 'plate') && <g transform={`translate(${plate} 0)`}>{load === 'camera' && <><SideCamera zoom={zoom} /><UpperPlate /></>}<LowerPlate c={c} /></g>}
            {load !== 'none' && <g {...thin}><path d="M-22 39H24V48L18 53H-16L-22 48z" fill={c('base', G2)} /><rect x="-32" y="42" width="10" height="7" rx="2" fill={c('fine-knob', G3)} /></g>}
          </g>
          {!only && (
            <g {...thin}>
              {load !== 'none' && <g transform={`translate(0 ${slide})`}><rect x="9" y="42" width="11" height="8" rx="2" fill={c('base-knob', G3)} /><path d="M20 40V52" stroke={EDGE} strokeWidth="5" /><path d="M20 40V52" stroke={c('base-knob', G3)} strokeWidth="2.800" /></g>}
              <path d="M-11 -30Q-11 -35 -6 -35H6Q11 -35 11 -30V54Q11 58 7 58H-7Q-11 58 -11 54z" fill={c('tilt-arm', G1)} /><rect x="-6" y="-31" width="12" height="7" rx="2" fill={GC2} />
            </g>
          )}
        </g>
        {!only && (
          <g {...thin}>
            <path d="M-74 81H-60L-54 66L-66 58z" fill={G2} />
            <g transform="translate(-68 50) rotate(-34)"><rect x="-13" y="-19" width="22" height="38" rx="4" fill={c('roll-motor', G2)} /><path d="M-7 -19V19" stroke={M3} /><rect x="9" y="-13" width="7" height="26" rx="2" fill={G3} /></g>
            <path d="M-57 34L-6 -7L5 7L-47 48z" fill={c('roll-arm', G1)} />
            {/* The slider is up toward the tilt motor when closed, down the arm when open (manual p. 22-23) */}
            <g transform="translate(-28 21) rotate(-38.500)"><rect x="-8" y="-6" width="16" height="12" rx="2.500" fill={G3} /><rect x={open.includes('tilt') ? -6 : 1} y="-4.500" width="5" height="9" rx="1" fill={c('tilt-lock', W)} /></g>
            <circle r="18" fill={c('tilt-motor', G1)} /><circle r="12.500" fill="none" stroke={on.includes('tilt-motor') ? EDGE : M3} /><circle r="4.500" fill={G3} />
          </g>
        )}
      </g>
    </g>
  )
}

/** The mounting base from behind: its knob beside the tilt arm, the camera plate on the outer half. */
export const Base = ({ c = (_: Part, f: string) => f, out = 0 }: { c?: (p: Part, f: string) => string; out?: number }) => (
  <g {...thin}><path d={`M${-26 - out} -27H20V-20H${-26 - out}z`} fill={G1} /><path d="M-6 -28H60V-16H54L50 -18H-2L-6 -20z" fill={c('base', G2)} /><circle cx="50" cy="-22" r="3" fill={c('base-knob', G3)} /><rect x={-34 - out} y="-27" width="9" height="7" rx="2" fill={c('fine-knob', G3)} /></g>
)

/** Camera and mounting base together, from behind. Turned for vertical shooting, the base stands beside the tilt arm (manual p. 13). */
export const CameraOnBase = ({ x = -5, y = -62, turn = 0, k = 1 }: { x?: number; y?: number; turn?: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${k}) translate(5 62)`}><Base /><g {...thin}><rect x="-22" y="-30" width="34" height="4" fill={G2} /></g><BackCamera /></g>
)

/** From behind, as you stand with it. The roll motor is the centre. */
export function Behind({ x, y, k = 1, rot = 0, slide = 0, on = [], open = [], o = 1, load = 'camera', legs, only, out = 0, bare }: Rig & {
  /** The remote is taken off, so its slot shows (manual p. 2). */
  bare?: boolean
  /** The roll arm, with the camera. */
  slide?: number
  load?: 'camera' | 'camera-upright' | 'phone' | 'phone-upright' | 'base' | 'none'
  legs?: boolean
  only?: 'camera'
  out?: number
}) {
  const c = paint(on)
  return (
    <g className="rig" transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
      {!only && (
        <g {...thin}>
          <path d="M-15 41H15V88Q13 130 16 190H-16Q-13 130 -15 88z" fill={c('handle', G2)} />
          <path d="M-12 100H12M-12 107H12M-12 114H12M-12 121H12M-12 128H12" stroke={M3} />
          <rect x="-24" y="46" width="9" height="20" rx="3" fill={c('roller', G3)} />
          {bare ? <><rect x="-13" y="44" width="26" height="46" rx="4" fill={G3} /><path d="M5 54V78" stroke="#e8c15a" strokeWidth="3" strokeDasharray="2.5 2.5" strokeLinecap="butt" /><circle cx="-4" cy="58" r="1.8" fill="#3b9dff" /><circle cx="-4" cy="66" r="1.8" fill={OK} /><circle cx="-4" cy="74" r="1.8" fill={OK} /></>
            : <><rect x="-13" y="44" width="26" height="46" rx="5" fill={c('remote', GC1)} /><rect x="-9.500" y="48" width="19" height="19" rx="2" fill={GG} /><circle cx="-5" cy="77" r="4.500" fill={C3} /><circle cx="6" cy="80" r="3.500" fill={C3} /><rect x="1" y="70" width="8" height="4" rx="2" fill={C3} /></>}
          <rect x="-14" y="33" width="28" height="9" rx="2" fill={c('pan-motor', G3)} />
          <path d="M-7 12H9L13 25H22V34H-7z" fill={c('pan-arm', G1)} />
          <rect x="-4" y="17" width="10" height="8" rx="1.500" fill={G3} /><rect x="-2.500" y={open.includes('roll') ? 21 : 18} width="7" height="3" fill={c('roll-lock', W)} />
          {legs && <><path d="M-14 188H14L104 208V215L0 200L-104 215V208z" fill={G2} /><path d="M-9 192H9L13 218H-13z" fill={G1} /></>}
        </g>
      )}
      <g {...spin(rot)}>
        <g transform={`translate(${slide} 0)`}>
          {!only && <g {...thin}><path d="M54 -86Q54 -90 58 -90H62Q66 -90 66 -86V-12H54z" fill={c('tilt-arm', G1)} /></g>}
          {load === 'base' && <Base c={c} out={out} />}
          {load === 'camera' && <><Base c={c} /><g {...thin}><rect x="-22" y="-30" width="34" height="4" fill={G2} /></g><BackCamera /></>}
          {load === 'camera-upright' && <CameraOnBase x={10} y={-62} turn={-90} />}
          {load === 'phone' && <g transform="translate(-2 -52)"><Phone arm={58} /></g>}
          {load === 'phone-upright' && <g transform="translate(-2 -58)"><Phone upright arm={58} /></g>}
          {!only && (
            <g {...thin}>
              <path d="M-26 -14H44L70 -50L82 -42L54 -4H-26z" fill={c('roll-arm', G1)} /><path d="M-20 -9H40" stroke={M3} />
              <g transform="translate(66 -36) rotate(-55)"><rect x="-6" y="-4.500" width="12" height="9" rx="2" fill={G3} /><rect x={open.includes('tilt') ? -4.5 : 0.5} y="-3" width="4" height="6" fill={c('tilt-lock', W)} /></g>
              <rect x="67" y="-76" width="19" height="38" rx="6" fill={c('tilt-motor', G1)} /><path d="M80 -74V-40" stroke={M3} />
            </g>
          )}
        </g>
      </g>
      {!only && <g {...thin}><path d="M-10 -3L-30 2V8L-8 6z" fill={c('roll-lever', G3)} /><circle r="15" fill={c('roll-motor', G1)} /><circle r="10" fill="none" stroke={on.includes('roll-motor') ? EDGE : M3} /><circle r="3.500" fill={G3} /></g>}
    </g>
  )
}

/** From above, lens up. The pan motor is the centre. `turn` places the whole view, `rot` is the pan axis. */
export function Above({ x, y, k = 1, rot = 0, turn = 0, slide = 0, on = [], o = 1, only }: Rig & { turn?: number; slide?: number; only?: 'camera' }) {
  const c = paint(on)
  return (
    <g className="rig" transform={`translate(${x} ${y}) scale(${k}) rotate(${turn})`} opacity={o}>
      <g {...spin(rot)}>
        <g transform={`translate(0 ${-slide})`}>
          {!only && <g {...thin}><rect x="-7" y="-36" width="14" height="84" rx="3" fill={c('pan-arm', G1)} /></g>}
          <TopCamera />
          {!only && (
            <g {...thin}>
              <path d="M-8 26H52L60 14V-14H70V20L58 38H-8z" fill={c('roll-arm', G1)} /><rect x="-14" y="30" width="28" height="21" rx="4" fill={c('roll-motor', G2)} /><path d="M-14 45H14" stroke={M3} />
              <rect x="54" y="-44" width="8" height="40" rx="2" fill={c('tilt-arm', G1)} /><rect x="62" y="-42" width="16" height="34" rx="5" fill={c('tilt-motor', G1)} />
            </g>
          )}
        </g>
      </g>
      {!only && <g {...thin}><circle r="9" fill={c('pan-motor', G3)} /><circle r="3" fill={EDGE} /></g>}
    </g>
  )
}

/** As it comes packed (manual p. 8): tilt arm folded out to one side, roll arm to the other. */
export const Packed = ({ x, y, k = 1, legs, o = 1 }: { x: number; y: number; k?: number; legs?: boolean; o?: number }) => (
  <g className="rig" transform={`translate(${x} ${y}) scale(${k})`} opacity={o} {...thin}>
    {legs && <><path d="M-14 128H14L104 146V153L0 138L-104 153V146z" fill={G2} /><path d="M-9 130H9L13 156H-13z" fill={G1} /></>}
    <path d="M-17 14H17V38L14 46Q12 84 15 130H-15Q-12 84 -14 46L-17 38z" fill={G2} /><path d="M-11 60H11M-11 67H11M-11 74H11M-11 81H11M-11 88H11" stroke={M3} />
    <circle cy="28" r="9" fill={G1} /><circle cy="28" r="4" fill={G3} /><rect x="-14" y="5" width="28" height="9" rx="2" fill={G3} />
    <path d="M-34 -4H36V5H-34z" fill={G1} />
    <path d="M24 0L50 -40L62 -33L38 5z" fill={G1} /><g transform="translate(50 -18) rotate(-57)"><rect x="-20" y="-3" width="38" height="20" rx="4" fill={G2} /></g>
    <path d="M-28 4L-46 -10L-38 -20L-18 -4z" fill={G1} /><g transform="translate(-52 -30) rotate(34)"><rect x="-44" y="-9" width="88" height="13" rx="3" fill={G1} /><rect x="-32" y="4" width="36" height="16" rx="4" fill={G2} /><circle cx="-36" cy="-3" r="4" fill={G3} /></g>
  </g>
)

/* ---------- Close-ups, drawn for a circle of radius 44 ---------- */

const Pad = ({ open, x, y, k = 0.62 }: { open: boolean; x: number; y: number; k?: number }) => <g className="rig" transform={`translate(${x} ${y}) scale(${k})`}><Lock x={0} y={0} open={open} f={EDGE} /></g>

/** Arrow with the same head at any length. `edge` adds a dark outline, for the pale close-ups. */
export const Move = ({ from, to, via, s: col = HI, w = 5, edge }: { from: Pt; to: Pt; via?: Pt; s?: string; w?: number; edge?: boolean }) => {
  const c = via ?? [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
  const a = Math.atan2(to[1] - c[1], to[0] - c[0]), h = w * 2.1
  const wing = (t: number) => `${to[0] - Math.cos(a + t) * h} ${to[1] - Math.sin(a + t) * h}`
  const p = { d: `M${from}Q${c} ${to}M${wing(0.7)}L${to}L${wing(-0.7)}`, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return <>{edge && <path {...p} stroke={EDGE} strokeWidth={w + 3.5} />}<path {...p} stroke={col} strokeWidth={w} /></>
}
const Turn = (p: { from: Pt; to: Pt; via: Pt }) => <Move {...p} w={4} edge />

/** A motor lock. The slider is down when open and up when closed, on all three (manual p. 8, 22-25). */
export const LockBox = ({ open, tilt }: { open: boolean; tilt?: boolean }) => (
  <g transform={tilt ? 'rotate(51.500)' : undefined}>
    <g {...bold}><rect x="-26" y="-26" width="52" height="52" rx="9" fill={G1} /><rect x="-18" y={open ? 5 : -19} width="36" height="14" rx="3" fill={HI} /></g>
    <Pad open={open} x={8} y={open ? -10 : 9} k={0.55} />
    <Move from={[-10, open ? -18 : 20]} to={[-10, open ? -3 : 5]} w={3} s={EDGE} />
  </g>
)
/** The knob that holds the mounting base (manual p. 9, 22). */
export const BaseKnob = ({ open }: { open: boolean }) => (
  <><g {...bold}><path d="M-40 -8H40V14H-40z" fill={G1} /><path d="M-26 -3H26V22H-26z" fill={G2} /><g transform="rotate(12 0 8)"><rect x="0" y="3" width="27" height="10" rx="5" fill={HI} /></g><circle cx="0" cy="8" r="11" fill={HI} /><circle cx="0" cy="8" r="4" fill={GC2} /></g>
    {open ? <Turn from={[21, -13]} to={[-20, -8]} via={[0, -38]} /> : <Turn from={[-21, -13]} to={[20, -8]} via={[0, -38]} />}<Pad open={open} x={-23} y={24} /></>
)
/** A round knob seen from its end. */
export const RoundKnob = ({ back }: { back?: boolean }) => (
  <><g {...bold}><circle r="14" cy="7" fill={HI} />{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5} 0 7)`} d="M0 -5.5V-3" strokeWidth="1.5" />)}<circle r="7" cy="7" fill={GC2} /></g>{back ? <Turn from={[24, 4]} to={[-24, 6]} via={[0, -46]} /> : <Turn from={[-24, 4]} to={[24, 6]} via={[0, -46]} />}</>
)
/** The upper lever under the mounting base: swung out is open, folded in is closed (manual p. 12, 23). */
export const UpperLever = ({ open }: { open: boolean }) => (
  <><g {...bold}><path d="M-36 -18H14V2L8 8H-36z" fill={G2} /><path d="M-32 -18V-26H20V-18" fill={G1} />
    {open ? <path d="M-6 8L10 12L22 4H33L31 18L16 24L-6 19z" fill={HI} /> : <rect x="-17" y="6" width="10" height="27" rx="3" fill={HI} />}
    <circle cx="-4" cy="10" r="7" fill={G1} />{open && <path d="M19 18L24 9M25 17L29 9" strokeWidth="1.600" />}</g><Pad open={open} x={open ? -21 : 20} y={open ? 17 : 13} /></>
)
/** An arm lever: it swings to the left to open and to the right to close (roll p. 24, pan p. 25, lower base lever p. 12). */
export const ArmLever = ({ open, above }: { open: boolean; above?: boolean }) => (
  <><g {...bold}><rect x="-38" y={above ? 2 : -22} width="76" height="17" rx="2" fill={G1} /><path d={above ? 'M-30 12H30' : 'M-30 -13H30'} stroke={M3} />
    <g transform={`translate(0 ${above ? -4 : 3}) scale(${open ? -1 : 1} 1)`}><path d="M-4 -5H16L22 -8H33V6H22L14 5H-4z" fill={HI} /><path d="M24 4L28 -5M29 4L32 -3" strokeWidth="1.500" /><circle r="7.500" fill={G2} /><circle r="2.500" fill={EDGE} /></g></g>
    <Move from={open ? [16, above ? -20 : 17] : [-16, above ? -20 : 17]} to={open ? [-18, above ? -21 : 18] : [18, above ? -21 : 18]} via={[0, above ? -34 : 31]} w={3.500} edge /><Pad open={open} x={open ? 25 : -25} y={above ? 24 : 9} k={0.55} /></>
)
/** The lever on the phone clamp: up is open, down is closed (manual p. 16). */
export const ClampLever = ({ open }: { open: boolean }) => (
  <><g {...bold}><rect x="4" y="-32" width="24" height="64" rx="3" fill={G1} /><rect x="-14" y="-20" width="18" height="40" rx="3" fill={G2} />
    <path d={open ? 'M-10 2V-24L-14 -33H-4L-1 -24V2z' : 'M-10 -2V24L-14 33H-4L-1 24V-2z'} fill={HI} /><circle cx="-5" cy="0" r="5" fill={G1} /></g>
    <Move from={open ? [-27, 14] : [-27, -14]} to={open ? [-27, -14] : [-27, 14]} w={3.5} edge /><Pad open={open} x={17} y={-4} k={0.55} /></>
)
export const PowerButton = () => <g><circle r="25" fill={G3} stroke={EDGE} strokeWidth="1.8" /><circle r="18" fill={HI} stroke={EDGE} strokeWidth="1.8" /><path d="M0 -10V-1M-6 -6A8.500 8.500 0 1 0 6 -6" fill="none" stroke={EDGE} strokeWidth="3" strokeLinecap="round" /></g>

/** The touchscreen remote, with whatever its screen shows. */
export const Remote = ({ x, y, k = 1, children }: { x: number; y: number; k?: number; children?: ReactNode }) => (
  <g className="rig" transform={`translate(${x} ${y}) scale(${k})`}>
    <g {...bold}><rect x="-44" y="-78" width="88" height="156" rx="16" fill={GC2} /><rect x="-36" y="-68" width="72" height="78" rx="5" fill={GC1} />
      <circle cx="-17" cy="46" r="17" fill={C3} /><circle cx="-17" cy="46" r="8" fill={G3} /><rect x="5" y="19" width="30" height="13" rx="6.500" fill={C3} /><circle cx="21" cy="55" r="13" fill={C3} /></g>
    <text x="20" y="29.500" textAnchor="middle" fontSize="10.500" fontWeight="800" fill={W}>M</text>{children}
  </g>
)

/* ---------- Labels ---------- */

/** A magnified circle, tied to its place on the gimbal. */
export const Zoom = ({ x, y, to, r = 42, n, t, children }: { x: number; y: number; to?: Pt; r?: number; n?: number; t?: string; children: ReactNode }) => {
  const a = to ? Math.atan2(to[1] - y, to[0] - x) : 0
  return (
    <>
      {to && <><path d={`M${x + Math.cos(a) * r} ${y + Math.sin(a) * r}L${to}`} stroke={W} strokeWidth="2" strokeDasharray="4 4" fill="none" /><circle cx={to[0]} cy={to[1]} r="3.500" fill={W} stroke={EDGE} /></>}
      <circle cx={x} cy={y} r={r} fill="#f3f7fa" stroke={W} strokeWidth="3" />
      <g transform={`translate(${x} ${y}) scale(${r / 44})`}>{children}</g>
      {n && <Num x={x - r * 0.78} y={y - r * 0.78} n={n} />}
      {t && <Say x={x} y={y + r + 18} t={t} />}
    </>
  )
}
export const Num = ({ x, y, n }: { x: number; y: number; n: number }) => <><circle cx={x} cy={y} r="11" fill={HI} stroke={EDGE} /><text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill={EDGE}>{n}</text></>
export const Say = ({ x, y, t, a = 'middle' }: { x: number; y: number; t: string; a?: 'start' | 'middle' | 'end' }) => <text x={x} y={y} textAnchor={a} fontSize="13.500" fontWeight="700" fill={W}>{t}</text>
/** A name with a line to its part. */
export const Tag = ({ x, y, t, to, a = 'start' }: { x: number; y: number; t: string; to: Pt; a?: 'start' | 'end' }) => <><path d={`M${x + (a === 'start' ? -5 : 5)} ${y - 5}L${to}`} stroke={W} strokeWidth="1.800" /><circle cx={to[0]} cy={to[1]} r="3" fill={W} stroke={EDGE} /><Say x={x} y={y} t={t} a={a} /></>
export const Mark = ({ x, y, ok }: { x: number; y: number; ok: boolean }) => <><circle cx={x} cy={y} r="14" fill={W} /><path d={ok ? `M${x - 6} ${y}L${x - 1} ${y + 5}L${x + 7} ${y - 5}` : `M${x - 5} ${y - 5}L${x + 5} ${y + 5}M${x + 5} ${y - 5}L${x - 5} ${y + 5}`} fill="none" stroke={ok ? '#08735a' : '#b3261e'} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></>
export const Shakes = ({ l, r, y = 90 }: { l: number; r: number; y?: number }) => <path d={`M${l} ${y - 34}q-10 14 0 28t0 28M${r} ${y - 34}q10 14 0 28t0 28`} stroke={RED} strokeWidth="5" fill="none" strokeLinecap="round" />
/** You, from above, holding the handle so it leans away. */
export const Holder = ({ x, y, hand }: { x: number; y: number; hand: Pt }) => (
  <g><path d={`M${x + 24} ${y - 4}Q${x + 36} ${y - 30} ${hand}`} stroke="#e6b08e" strokeWidth="13" fill="none" strokeLinecap="round" /><ellipse cx={x} cy={y} rx="46" ry="17" fill={GC2} stroke={EDGE} /><circle cx={x} cy={y - 2} r="14" fill="#6b4a35" stroke={EDGE} /></g>
)
