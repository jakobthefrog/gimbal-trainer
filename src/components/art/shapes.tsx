/**
 * One small picture per lesson, showing its effect. Drawn on a 120 x 100 canvas.
 * Yellow always means movement. Section colours come from the .art-A to .art-F classes.
 */
export const HI = '#ffd21f'
export const INK = '#101614'
export const W = '#ffffff'
export const A = 'var(--art-a)' // background
export const B = 'var(--art-b)' // middle
export const L = 'var(--art-c)' // light

export type Pt = [number, number]

export const R = ({ x, y, w, h, f = B, r = 0, o = 1 }: { x: number; y: number; w: number; h: number; f?: string; r?: number; o?: number }) =>
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} opacity={o} />
export const Dot = ({ x, y, r, f = L, o = 1 }: { x: number; y: number; r: number; f?: string; o?: number }) => <circle cx={x} cy={y} r={r} fill={f} opacity={o} />
export const Line = ({ d, s = L, w = 3, o = 1, dash }: { d: string; s?: string; w?: number; o?: number; dash?: string }) =>
  <path d={d} fill="none" stroke={s} strokeWidth={w} opacity={o} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />
export const Fill = ({ d, f = B, o = 1 }: { d: string; f?: string; o?: number }) => <path d={d} fill={f} opacity={o} />

/** Movement arrow. An optional middle point bends it. */
export function Arr({ from, to, via, w = 4, s = HI }: { from: Pt; to: Pt; via?: Pt; w?: number; s?: string }) {
  const c = via ?? [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
  const a = Math.atan2(to[1] - c[1], to[0] - c[0])
  const wing = (t: number) => `${to[0] - Math.cos(a + t) * w * 2.2} ${to[1] - Math.sin(a + t) * w * 2.2}`
  return <Line s={s} w={w} d={`M${from}Q${c} ${to}M${wing(0.65)}L${to}L${wing(-0.65)}`} />
}

/** Standing person. x is the centre, y is the ground. */
export const Man = ({ x, y, h, f = INK, o = 1 }: { x: number; y: number; h: number; f?: string; o?: number }) => (
  <g fill={f} opacity={o}>
    <circle cx={x} cy={y - h * 0.86} r={h * 0.14} />
    <path d={`M${x - h * 0.2} ${y}V${y - h * 0.48}a${h * 0.2} ${h * 0.2} 0 0 1 ${h * 0.4} 0V${y}z`} />
  </g>
)
/** Camera from the side, lens to the right. */
export const Cam = ({ x, y, k = 1, rot = 0, f = W }: { x: number; y: number; k?: number; rot?: number; f?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} fill={f}><rect x="-11" y="-8" width="16" height="16" rx="3" /><rect x="6" y="-5" width="8" height="10" rx="1.5" /></g>
)
/** The camera's frame. */
export const Frame = ({ x, y, w, h, o = 1, dash }: { x: number; y: number; w: number; h: number; o?: number; dash?: string }) =>
  <rect x={x} y={y} width={w} height={h} rx="2" fill="none" stroke={W} strokeWidth="2.5" opacity={o} strokeDasharray={dash} />

export const Hills = ({ y = 100 }: { y?: number }) => <><Fill d={`M-5 ${y}L28 38L52 70L78 30L125 ${y}z`} /><Fill f={L} o={0.85} d="M78 30L69 43L76 47L82 42L89 47z" /></>

/**
 * The gimbal seen from behind, simplified. Layout follows the manual (p. 47): pan on top of the handle,
 * roll behind and below the camera, tilt at the camera's right side.
 */
export function Gimbal({ x = 57, y = 38, k = 1, on = '', load = 'camera', rot = 0 }: { x?: number; y?: number; k?: number; on?: string; load?: 'camera' | 'phone' | 'none'; rot?: number }) {
  const c = (axis: string) => (on.includes(axis) ? HI : W)
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <rect x="-5" y="38" width="13" height="40" rx="4" fill={INK} />
      <Line s={L} w={5} d="M1 34L-8 22" />
      <Line s={L} w={5} d="M-8 20Q20 22 31 4V-4" />
      <rect x="-8" y="31" width="19" height="8" rx="3" fill={c('p')} />
      <circle cx="-9" cy="19" r="8" fill={c('r')} />
      {load === 'camera' && <><rect x="-22" y="-19" width="46" height="31" rx="4" fill={INK} /><rect x="-10" y="-25" width="16" height="8" rx="2" fill={INK} /><rect x="-17" y="-13" width="26" height="19" rx="2" fill={B} /></>}
      {load === 'phone' && <><rect x="-25" y="-16" width="49" height="26" rx="4" fill={INK} /><rect x="-21" y="-13" width="41" height="20" rx="1.5" fill={B} /></>}
      {load === 'none' && <rect x="-14" y="6" width="38" height="6" rx="2" fill={INK} />}
      <circle cx="31" cy="-5" r="8" fill={c('t')} />
    </g>
  )
}

export const Lock = ({ x, y, open, f = W }: { x: number; y: number; open?: boolean; f?: string }) => (
  <g transform={`translate(${x} ${y})`}><Line s={f} w={4} d={open ? 'M-7 0V-9a7 7 0 0 1 14 -2' : 'M-7 0V-8a7 7 0 0 1 14 0V0'} /><rect x="-12" y="0" width="24" height="19" rx="3" fill={f} /><circle cx="0" cy="9" r="3" fill={INK} /></g>
)

/** Mode pictures: arrows on the axes that follow you (manual p. 48-49). */
export const Follow = ({ pan, tilt, roll }: { pan?: boolean; tilt?: boolean; roll?: boolean }) => (
  <>
    <rect x="36" y="32" width="48" height="34" rx="5" fill={INK} /><rect x="51" y="25" width="18" height="9" rx="2" fill={INK} /><circle cx="60" cy="49" r="11" fill={L} /><circle cx="60" cy="49" r="5" fill={INK} />
    {pan && <><Arr from={[60, 84]} to={[92, 78]} via={[78, 85]} /><Arr from={[60, 84]} to={[28, 78]} via={[42, 85]} /></>}
    {tilt && <><Arr from={[102, 49]} to={[98, 24]} via={[103, 35]} /><Arr from={[102, 49]} to={[98, 72]} via={[103, 62]} /></>}
    {roll && <><Arr from={[24, 34]} to={[46, 13]} via={[29, 18]} /></>}
  </>
)

/** Section colour with light on it. */
export const Backdrop = ({ x = 0, y = 0, w, h }: { x?: number; y?: number; w: number; h: number }) => <><rect x={x} y={y} width={w} height={h} fill="var(--art-a)" /><rect x={x} y={y} width={w} height={h} fill="url(#p-spot)" /></>
