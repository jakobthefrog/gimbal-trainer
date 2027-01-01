import type { ReactNode } from 'react'
import { Arr, W, type Pt } from './shapes'
import { C1, C3 } from './mt3'

/** Skies, places and people shared by the chapter covers, the shot pictures and the animations. Drawn for a 240 x 300 canvas. */
export const p = (id: string) => `url(#p-${id})`
export const INK = '#0f1318'
export const Full = ({ f, o = 1 }: { f: string; o?: number }) => <rect width="240" height="300" fill={f} opacity={o} />
export const Glow = ({ x, y, r, f = 'glow', o = 1 }: { x: number; y: number; r: number; f?: string; o?: number }) => <circle cx={x} cy={y} r={r} fill={p(f)} opacity={o} />
export const Corners = ({ x, y, w, h, o = 1, c = 14 }: { x: number; y: number; w: number; h: number; o?: number; c?: number }) => (
  <path d={`M${x} ${y + c}V${y}H${x + c}M${x + w - c} ${y}H${x + w}V${y + c}M${x + w} ${y + h - c}V${y + h}H${x + w - c}M${x + c} ${y + h}H${x}V${y + h - c}`} fill="none" stroke={W} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity={o} />
)
export const Go = (a: { from: Pt; to: Pt; via?: Pt; w?: number }) => <Arr w={3.6} {...a} />

/** Standing figure. x is the centre, y the ground, h the height. */
export const Person = ({ x, y, h, f = INK, o = 1, rim }: { x: number; y: number; h: number; f?: string; o?: number; rim?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} opacity={o}>
    <g fill={f}><circle cy="-91" r="8" /><path d="M-4 -84Q-14 -82 -16 -70L-18 -44Q-15 -40 -13 -44L-11 -60L-11 -36L-9 0H-2L0 -34L2 0H9L11 -36L11 -60L13 -44Q15 -40 18 -44L16 -70Q14 -82 4 -84z" /></g>
    {rim && <path d="M6 -97Q10 -91 6 -85M8 -82Q15 -79 16.500 -69L18 -46M11 -36L9 -2" fill="none" stroke={rim} strokeWidth="1.800" strokeLinecap="round" />}
  </g>
)
/** Walking to the right. With `rig`, carrying the gimbal. */
export const Walk = ({ x, y, h, f = INK, o = 1, rig }: { x: number; y: number; h: number; f?: string; o?: number; rig?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} opacity={o} stroke={f} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 -48L11 -27L7 -4H15M-1 -48L-7 -25L-21 -8L-17 -3" strokeWidth="8" /><path d="M-6 -83Q4 -88 9 -80L10 -46H-7z" fill={f} strokeWidth="2" /><circle cx="4" cy="-93" r="8" fill={f} stroke="none" />
    {rig ? <><path d="M5 -76L13 -62L25 -63" strokeWidth="6" /><path d="M26 -54V-72" stroke="#c9d3db" strokeWidth="4" /><path d="M18 -86H32V-75H18z" fill={C1} strokeWidth="1.500" /><path d="M33 -83H42V-77H33z" fill={C3} stroke="none" /></>
      : <path d="M4 -78L15 -63L24 -59M1 -78L-11 -64L-12 -50" strokeWidth="6" />}
  </g>
)
export const Peaks = ({ y = 190, c = ['#8d8096', '#5b5a78', '#2d3350', '#161c2e'] }: { y?: number; c?: string[] }) => (
  <g transform={`translate(0 ${y - 190})`}>
    <path fill={c[0]} d="M0 160L30 128L52 146L92 92L118 124L146 104L188 146L214 126L240 150V310H0z" /><path fill={W} opacity=".5" d="M92 92L79 110L88 108L94 116L102 108L108 112z" />
    <path fill={c[1]} d="M0 182L38 150L70 174L112 138L160 180L204 148L240 172V310H0z" />
    <path fill={c[2]} d="M0 196L50 172L98 198L150 172L196 200L240 180V310H0z" />{c[3] && <path fill={c[3]} d="M0 222Q60 200 120 214T240 206V310H0z" />}
  </g>
)
export const Pine = ({ x, y, h, f }: { x: number; y: number; h: number; f: string }) => <path fill={f} transform={`translate(${x} ${y}) scale(${h / 100})`} d="M0 -100L14 -72H7L21 -46H12L28 -16H4V0H-4V-16H-28L-12 -46H-21L-7 -72H-14z" />
export const Pines = ({ y, h, f, n = 9, s = 0 }: { y: number; h: number; f: string; n?: number; s?: number }) => <>{Array.from({ length: n }, (_, i) => <Pine key={i} x={(i * 240) / (n - 1) + ((i * 37 + s) % 13) - 6} y={y + ((i * 11 + s) % 9)} h={h * (0.78 + ((i * 53 + s) % 40) / 100)} f={f} />)}</>
export const Trunks = ({ f, xs, w = 16 }: { f: string; xs: number[]; w?: number }) => <>{xs.map((x) => <path key={x} fill={f} d={`M${x - w / 2} 0H${x + w / 2}L${x + w * 0.6} 262H${x - w * 0.6}z`} />)}</>
export const LIT = ['#ffd58a', '#f5a55c', '#8fd3ef', '#ffe9bd']
export const Tower = ({ x, y, w, h, lit = 0.5, f = 'tower', s = 1, cell = 11 }: { x: number; y: number; w: number; h: number; lit?: number; f?: string; s?: number; cell?: number }) => {
  const cols = Math.floor((w - 6) / cell), rows = Math.floor((h - 10) / (cell * 1.25))
  return <><rect x={x} y={y} width={w} height={h} fill={p(f)} />{Array.from({ length: cols * rows }, (_, i) => { const k = (i * 7919 + s * 104729) % 97; return k / 97 < lit && <rect key={i} x={x + 5 + (i % cols) * cell} y={y + 7 + Math.floor(i / cols) * cell * 1.25} width={cell * 0.55} height={cell * 0.72} fill={LIT[k % 4]} opacity={0.35 + (k % 6) / 10} /> })}</>
}
export const City = ({ y = 190, lit = 0.5 }: { y?: number; lit?: number }) => <><Tower x={-6} y={y - 120} w={48} h={122} lit={lit} s={2} /><Tower x={46} y={y - 78} w={40} h={80} lit={lit} s={5} /><Tower x={90} y={y - 146} w={44} h={148} lit={lit} s={3} /><Tower x={138} y={y - 92} w={46} h={94} lit={lit} s={7} /><Tower x={188} y={y - 132} w={58} h={134} lit={lit} s={4} /></>
export const Bokeh = ({ d }: { d: [number, number, number, number][] }) => <>{d.map(([x, y, r, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={LIT[c]} opacity=".42" />)}</>
/** Light mirrored on wet ground or water. */
export const Mirror = ({ x, y, w, h, f, o = 0.4 }: { x: number; y: number; w: number; h: number; f: string; o?: number }) => <>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={x - w * (0.5 - (i % 3) * 0.07)} y={y + (i * h) / 7} width={w * (1 - (i % 3) * 0.16)} height={h / 14} rx={h / 28} fill={f} opacity={o * (1 - i / 8)} />)}</>
/** A corridor in one-point perspective, with light at its end. */
export const Hall = ({ e = 46, cy = 140 }: { e?: number; cy?: number }) => {
  const l = 120 - e, r = 120 + e, t = cy - e * 1.35, b = cy + e * 1.35
  return <><Full f="#2a201a" /><path fill={p('wall')} d={`M0 0L${l} ${t}V${b}L0 300z`} /><path fill={p('wall2')} d={`M240 0L${r} ${t}V${b}L240 300z`} /><path fill="#4a3322" d={`M0 0H240L${r} ${t}H${l}z`} /><path fill={p('ground')} d={`M0 300H240L${r} ${b}H${l}z`} /><rect x={l} y={t} width={e * 2} height={b - t} fill={p('lamp')} /><path fill="#ffdf9c" opacity=".28" d={`M${l} ${b}H${r}L${r + 46} 300H${l - 46}z`} />
    <path d={[0.3, 0.6].map((k) => `M${l * k} ${t * k}V${300 - (300 - b) * k}M${240 - l * k} ${t * k}V${300 - (300 - b) * k}`).join('')} stroke="#120d0a" strokeWidth="2.500" opacity=".5" /></>
}
export const Studio = ({ s, children }: { s: 'A' | 'B'; children: ReactNode }) => <g className={`art-${s}`}><Full f="var(--art-a)" /><path d="M0 214Q120 200 240 214V300H0z" fill="#000" opacity=".2" /><Full f={p('spot')} />{children}</g>
export const Runner = ({ x, y, h, o = 1 }: { x: number; y: number; h: number; o?: number }) => <g transform={`translate(${x} ${y}) scale(${h / 100})`} opacity={o} stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx="13" cy="-90" r="8.500" fill={INK} stroke="none" /><path d="M7 -76L-3 -46" strokeWidth="15" /><path d="M-3 -44L17 -31L9 -6M-4 -44L-15 -22L-37 -23" strokeWidth="8.500" /><path d="M8 -76L24 -59L36 -68M5 -75L-15 -67L-20 -50" strokeWidth="6.500" /></g>
export const Lake = ({ y = 200 }: { y?: number }) => <><rect y={y} width="240" height={300 - y} fill={p('water')} /><Mirror x={150} y={y + 6} w={62} h={80} f="#ffd9a0" /></>
