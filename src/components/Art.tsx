import type { ReactNode } from 'react'

/**
 * One small picture per lesson, showing its effect. Drawn on a 120 x 100 canvas.
 * Yellow always means movement. Section colours come from the .art-A to .art-F classes.
 */
const HI = '#ffd21f'
const INK = '#101614'
const W = '#ffffff'
const A = 'var(--art-a)' // background
const B = 'var(--art-b)' // middle
const L = 'var(--art-c)' // light

type Pt = [number, number]

const R = ({ x, y, w, h, f = B, r = 0, o = 1 }: { x: number; y: number; w: number; h: number; f?: string; r?: number; o?: number }) =>
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} opacity={o} />
const Dot = ({ x, y, r, f = L, o = 1 }: { x: number; y: number; r: number; f?: string; o?: number }) => <circle cx={x} cy={y} r={r} fill={f} opacity={o} />
const Line = ({ d, s = L, w = 3, o = 1, dash }: { d: string; s?: string; w?: number; o?: number; dash?: string }) =>
  <path d={d} fill="none" stroke={s} strokeWidth={w} opacity={o} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />
const Fill = ({ d, f = B, o = 1 }: { d: string; f?: string; o?: number }) => <path d={d} fill={f} opacity={o} />

/** Movement arrow. An optional middle point bends it. */
function Arr({ from, to, via, w = 4, s = HI }: { from: Pt; to: Pt; via?: Pt; w?: number; s?: string }) {
  const c = via ?? [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
  const a = Math.atan2(to[1] - c[1], to[0] - c[0])
  const wing = (t: number) => `${to[0] - Math.cos(a + t) * w * 2.2} ${to[1] - Math.sin(a + t) * w * 2.2}`
  return <Line s={s} w={w} d={`M${from}Q${c} ${to}M${wing(0.65)}L${to}L${wing(-0.65)}`} />
}

/** Standing person. x is the centre, y is the ground. */
const Man = ({ x, y, h, f = INK, o = 1 }: { x: number; y: number; h: number; f?: string; o?: number }) => (
  <g fill={f} opacity={o}>
    <circle cx={x} cy={y - h * 0.86} r={h * 0.14} />
    <path d={`M${x - h * 0.2} ${y}V${y - h * 0.48}a${h * 0.2} ${h * 0.2} 0 0 1 ${h * 0.4} 0V${y}z`} />
  </g>
)
/** Camera from the side, lens to the right. */
const Cam = ({ x, y, k = 1, rot = 0, f = W }: { x: number; y: number; k?: number; rot?: number; f?: string }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} fill={f}><rect x="-11" y="-8" width="16" height="16" rx="3" /><rect x="6" y="-5" width="8" height="10" rx="1.5" /></g>
)
/** The camera's frame. */
const Frame = ({ x, y, w, h, o = 1, dash }: { x: number; y: number; w: number; h: number; o?: number; dash?: string }) =>
  <rect x={x} y={y} width={w} height={h} rx="2" fill="none" stroke={W} strokeWidth="2.5" opacity={o} strokeDasharray={dash} />

const Hills = ({ y = 100 }: { y?: number }) => <><Fill d={`M-5 ${y}L28 38L52 70L78 30L125 ${y}z`} /><Fill f={L} o={0.85} d="M78 30L69 43L76 47L82 42L89 47z" /></>

/**
 * The gimbal seen from behind, simplified. Layout follows the manual (p. 47): pan on top of the handle,
 * roll behind and below the camera, tilt at the camera's right side.
 */
function Gimbal({ x = 57, y = 38, k = 1, on = '', load = 'camera', rot = 0 }: { x?: number; y?: number; k?: number; on?: string; load?: 'camera' | 'phone' | 'none'; rot?: number }) {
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

const Lock = ({ x, y, open, f = W }: { x: number; y: number; open?: boolean; f?: string }) => (
  <g transform={`translate(${x} ${y})`}><Line s={f} w={4} d={open ? 'M-7 0V-9a7 7 0 0 1 14 -2' : 'M-7 0V-8a7 7 0 0 1 14 0V0'} /><rect x="-12" y="0" width="24" height="19" rx="3" fill={f} /><circle cx="0" cy="9" r="3" fill={INK} /></g>
)

/** Mode pictures: arrows on the axes that follow you (manual p. 48-49). */
const Follow = ({ pan, tilt, roll }: { pan?: boolean; tilt?: boolean; roll?: boolean }) => (
  <>
    <rect x="36" y="32" width="48" height="34" rx="5" fill={INK} /><rect x="51" y="25" width="18" height="9" rx="2" fill={INK} /><circle cx="60" cy="49" r="11" fill={L} /><circle cx="60" cy="49" r="5" fill={INK} />
    {pan && <><Arr from={[60, 84]} to={[92, 78]} via={[78, 85]} /><Arr from={[60, 84]} to={[28, 78]} via={[42, 85]} /></>}
    {tilt && <><Arr from={[102, 49]} to={[98, 24]} via={[103, 35]} /><Arr from={[102, 49]} to={[98, 72]} via={[103, 62]} /></>}
    {roll && <><Arr from={[24, 34]} to={[46, 13]} via={[29, 18]} /></>}
  </>
)

const art: Record<string, ReactNode> = {
  // A. Know your gimbal
  parts: <><Gimbal />{([[57, 18], [92, 33], [46, 57], [63, 90]] as Pt[]).map(([x, y]) => <Dot key={y} x={x} y={y} r={4.5} f={HI} />)}<Line s={HI} w={2} d="M57 18H16M46 57H16M63 90H104" /></>,
  axes: <><Gimbal on="ptr" /><Arr from={[104, 46]} to={[103, 16]} via={[113, 30]} /><Arr from={[33, 69]} to={[27, 42]} via={[20, 58]} /><Arr from={[72, 84]} to={[97, 74]} via={[88, 84]} /></>,
  'locks-and-levers': <><Lock x={34} y={44} open /><R x={66} y={56} w={40} h={12} f={L} r={4} /><Dot x={74} y={56} r={8} f={W} /><Line s={W} w={7} d="M74 56L100 34" /><Arr from={[104, 48]} to={[88, 26]} via={[104, 32]} w={3.5} /></>,
  folding: <><g opacity=".45"><Gimbal x={34} y={34} k={0.72} load="none" /></g><Arr from={[62, 30]} to={[80, 40]} via={[74, 28]} /><R x={86} y={44} w={11} h={42} f={INK} r={4} /><Dot x={84} y={52} r={7} f={W} /><Dot x={99} y={64} r={7} f={W} /><Line d="M84 52L99 64" w={5} /></>,
  'mount-r5': <><g transform="translate(60 34)"><rect x="-24" y="-18" width="48" height="32" rx="4" fill={INK} /><rect x="-9" y="-25" width="18" height="9" rx="2" fill={INK} /><circle cy="-2" r="11" fill={L} /><circle cy="-2" r="5" fill={INK} /></g><Arr from={[60, 53]} to={[60, 70]} /><R x={34} y={76} w={52} h={8} f={W} r={2} /><R x={24} y={85} w={72} h={6} f={L} r={2} /></>,
  'balance-tilt': <><Gimbal on="t" /><Arr from={[104, 46]} to={[103, 16]} via={[113, 30]} /></>,
  'balance-roll': <><Gimbal on="r" /><Arr from={[60, 72]} to={[96, 62]} via={[80, 73]} /><Arr from={[36, 74]} to={[16, 66]} via={[26, 74]} /></>,
  'balance-pan': <><g transform="rotate(16 60 60)"><Gimbal on="p" /></g><Arr from={[72, 86]} to={[100, 82]} via={[86, 91]} /></>,
  'final-check': <><Gimbal x={48} on="ptr" /><Dot x={94} y={72} r={16} f={W} /><Line s="#08735a" w={5} d="M86 72L92 78L102 66" /></>,
  'mount-phone': <><Gimbal load="phone" /></>,
  'save-profile': <><R x={20} y={16} w={80} h={70} f={W} r={6} />{[28, 43, 58, 73].map((y, i) => <g key={y}><Dot x={32} y={y} r={4.5} f={B} /><R x={42} y={y - 3} w={[34, 26, 38, 30][i]} h={6} f={L} r={3} /></g>)}<Dot x={96} y={80} r={13} f={HI} /><Line s={INK} w={4} d="M90 80L95 85L103 75" /></>,
  // B. The remote and modes
  remote: <><R x={38} y={8} w={44} h={82} f={INK} r={9} /><R x={44} y={15} w={32} h={34} f={L} r={3} /><Dot x={53} y={68} r={9} f={B} /><Dot x={53} y={68} r={4} f={W} /><R x={67} y={60} w={9} h={6} f={W} r={3} /><Dot x={71} y={76} r={4.5} f={HI} /><Line s={HI} w={3} d="M92 22Q98 32 92 42M100 16Q109 32 100 48M28 22Q22 32 28 42M20 16Q11 32 20 48" /></>,
  'mode-pf': <Follow pan />,
  'mode-ptf': <Follow pan tilt />,
  'mode-pov': <Follow pan tilt roll />,
  'mode-custom': <><Follow /><Lock x={91} y={66} f={HI} /></>,
  'mode-sport': <><Line s={HI} w={4} d="M10 34H38M4 50H34M12 66H36" /><g transform="rotate(14 72 60)"><Dot x={74} y={24} r={9} f={INK} /><Line s={INK} w={9} d="M74 38L70 60M70 60L86 68L82 86M70 60L60 74L44 74" /><Line s={INK} w={6} d="M74 42L90 50M73 42L58 50" /></g></>,
  'mode-inception': <>{[0, 14, 28, 42].map((r, i) => <g key={r} transform={`rotate(${r} 60 50)`}><Frame x={14 + i * 10} y={14 + i * 8} w={92 - i * 20} h={72 - i * 16} o={0.35 + i * 0.2} /></g>)}<Arr from={[60, 43]} to={[60, 59]} via={[78, 50]} w={3} /></>,
  'ai-tracking': <><R x={0} y={78} w={120} h={22} /><Man x={62} y={86} h={56} /><Line s="#5cf08f" w={3.5} d="M38 34V24H48M76 24H86V34M86 80V90H76M48 90H38V80" /><Arr from={[94, 56]} to={[112, 56]} w={3.5} /></>,
  'mode-choice': <>{([[16, 14], [64, 14], [16, 54], [64, 54]] as Pt[]).map(([x, y], i) => <R key={i} x={x} y={y} w={40} h={33} f={i === 1 ? HI : B} r={5} />)}<Line s={INK} w={5} d="M75 31L82 38L94 23" /><Line s={L} w={3.5} d="M27 30H45M36 62V79M75 71H93M84 62V79M27 71H45" /></>,
  // C. First shots
  'smooth-walk': <><Line s={W} o={0.45} w={3} d="M8 26Q18 8 28 26T48 26T68 26T88 26T112 26" /><Arr from={[8, 40]} to={[112, 40]} /><Dot x={52} y={46} r={8} f={INK} /><Line s={INK} w={8} d="M51 58L49 70M49 70L62 78L56 93M49 70L44 82L31 90" /><Line s={INK} w={5} d="M51 60L62 64L72 60" /></>,
  'static-hold': <><Dot x={34} y={28} r={9} f={L} /><Hills /><R x={0} y={82} w={120} h={18} f={INK} o={0.35} /><Line s={W} w={3.5} d="M12 26V12H26M94 12H108V26M108 74V88H94M26 88H12V74" /></>,
  'push-in': <><R x={38} y={14} w={44} h={72} f={L} /><Man x={60} y={86} h={52} /><Frame x={5} y={5} w={110} h={90} o={0.4} /><Frame x={20} y={17} w={80} h={66} o={0.7} /><Arr from={[10, 12]} to={[28, 26]} /><Arr from={[110, 12]} to={[92, 26]} /><Arr from={[10, 90]} to={[28, 76]} /><Arr from={[110, 90]} to={[92, 76]} /></>,
  'pull-out': <><Hills /><R x={0} y={80} w={120} h={20} f={INK} o={0.35} /><Man x={60} y={82} h={20} f={W} /><Frame x={44} y={56} w={32} h={27} /><Arr from={[40, 52]} to={[16, 28]} /><Arr from={[80, 52]} to={[104, 28]} /><Arr from={[40, 86]} to={[18, 90]} /><Arr from={[80, 86]} to={[102, 90]} /></>,
  pan: <><Hills /><Frame x={6} y={30} w={48} h={40} o={0.45} dash="4 4" /><Frame x={62} y={30} w={50} h={42} /><Arr from={[24, 84]} to={[98, 84]} via={[62, 94]} /></>,
  'tilt-reveal': <><R x={34} y={6} w={46} h={94} f={B} /><Fill f={L} d="M34 6L57 -8L80 6z" />{[16, 32, 48, 64, 80].map((y) => <g key={y}><R x={41} y={y} w={8} h={9} f={L} /><R x={53} y={y} w={8} h={9} f={L} /><R x={65} y={y} w={8} h={9} f={L} /></g>)}<Frame x={26} y={60} w={62} h={35} o={0.5} dash="4 4" /><Frame x={26} y={5} w={62} h={38} /><Arr from={[102, 86]} to={[102, 18]} /></>,
  'side-tracking': <>{[12, 44, 76, 108].map((x) => <R key={x} x={x - 4} y={10} w={8} h={66} />)}<R x={0} y={76} w={120} h={24} f={INK} o={0.35} /><Man x={34} y={78} h={48} o={0.25} /><Man x={62} y={78} h={48} /><Frame x={36} y={18} w={54} h={64} /><Arr from={[30, 91]} to={[96, 91]} /></>,
  follow: <><Fill d="M0 100L50 34H70L120 100z" /><Dot x={60} y={32} r={13} f={L} /><Fill f={A} d="M0 34H120V46H0z" /><R x={0} y={34} w={120} h={2} f={L} o={0.5} /><Man x={60} y={86} h={52} /><Arr from={[26, 92]} to={[42, 58]} /><Arr from={[94, 92]} to={[78, 58]} /></>,
  // D. Building skills
  lead: <><Fill d="M0 100L46 30H74L120 100z" /><Man x={60} y={82} h={62} /><Dot x={60} y={28.7} r={8.7} f={L} /><Dot x={57} y={27.5} r={1.4} f={INK} /><Dot x={63} y={27.5} r={1.4} f={INK} /><Line s={INK} w={1.5} d="M57 32Q60 34 63 32" /><Arr from={[30, 52]} to={[14, 90]} /><Arr from={[90, 52]} to={[106, 90]} /></>,
  orbit: <><ellipse cx="60" cy="68" rx="46" ry="19" fill="none" stroke={HI} strokeWidth="4" strokeDasharray="8 7" strokeLinecap="round" /><Man x={60} y={74} h={56} /><Arr from={[52, 87]} to={[92, 80]} via={[76, 88]} /><Cam x={18} y={66} k={1.1} rot={-6} /></>,
  'foreground-reveal': <><R x={0} y={78} w={120} h={22} /><Dot x={88} y={28} r={11} f={L} /><Man x={80} y={84} h={48} /><Fill f={INK} d="M0 0H42Q58 14 44 30Q62 44 46 60Q60 80 48 100H0z" /><Arr from={[26, 50]} to={[62, 50]} w={5} /></>,
  'low-angle': <><Dot x={96} y={20} r={10} f={L} /><Fill f={INK} d="M48 100L58 34Q60 22 70 22T82 34L100 100H84L72 60L64 100z" /><Dot x={70} y={13} r={8} f={INK} /><R x={0} y={92} w={120} h={8} /><Cam x={18} y={82} k={1.1} rot={-28} /><Arr from={[33, 68]} to={[48, 36]} via={[36, 48]} /></>,
  'rise-descend': <><Hills /><R x={0} y={84} w={120} h={16} f={INK} o={0.35} /><Cam x={88} y={78} k={1} f={W} rot={180} /><g opacity=".5"><Cam x={88} y={50} rot={180} /></g><Cam x={88} y={20} rot={180} /><Arr from={[108, 80]} to={[108, 16]} /></>,
  'parallax-slide': <><g opacity=".7"><Hills y={72} /></g><R x={0} y={70} w={120} h={30} f={B} /><Man x={62} y={82} h={36} f={W} /><Fill f={INK} d="M4 100L20 38L36 100zM88 100L104 34L120 100z" /><Arr from={[70, 16]} to={[52, 16]} w={3} /><Arr from={[92, 88]} to={[30, 88]} w={5} /></>,
  vertical: <><g opacity=".4"><Hills /></g><R x={36} y={5} w={48} h={90} f={L} r={3} /><Fill f={B} d="M36 95V64L52 48L64 62L74 52L84 64V95z" /><Man x={60} y={95} h={58} /><Frame x={36} y={5} w={48} h={90} /></>,
  'slow-motion': <><R x={0} y={86} w={120} h={14} /><Man x={20} y={84} h={36} o={0.2} /><Man x={38} y={68} h={36} o={0.4} /><Man x={60} y={58} h={36} /><Man x={82} y={68} h={36} o={0.4} /><Man x={100} y={84} h={36} o={0.2} /><Arr from={[12, 40]} to={[108, 40]} via={[60, -22]} w={3.5} /></>,
  // E. Advanced
  'inception-roll': <>{[0, 18, 36, 54].map((r, i) => <g key={r} transform={`rotate(${r} 60 50) translate(60 50) scale(${1.25 - i * 0.29}) translate(-60 -50)`}><rect x="6" y="6" width="108" height="88" fill={i % 2 ? B : A} stroke={L} strokeWidth="2" /></g>)}<g transform="rotate(54 60 50)"><Man x={60} y={64} h={26} f={W} /></g><Arr from={[98, 68]} to={[74, 14]} via={[112, 28]} /></>,
  'whip-pan': <><R x={0} y={0} w={34} h={100} f={L} /><Man x={16} y={88} h={52} /><R x={86} y={0} w={34} h={100} f={B} /><Man x={104} y={88} h={52} f={W} />{[10, 24, 38, 66, 80, 92].map((y, i) => <Line key={y} s={i % 2 ? L : W} o={0.7} w={4} d={`M${30 + (i % 3) * 5} ${y}H${92 - (i % 2) * 8}`} />)}<Arr from={[32, 52]} to={[90, 52]} w={6} /></>,
  'matched-movement': <><R x={0} y={0} w={60} h={100} f={L} /><Fill f={B} d="M0 100V74L22 48L40 68L60 52V100z" /><R x={60} y={0} w={60} h={100} f={B} />{[70, 86, 102].map((x) => <R key={x} x={x} y={42 - (x % 3) * 8} w={12} h={80} f={A} />)}<Line s={W} w={3} d="M60 0V100" dash="6 6" /><Arr from={[14, 34]} to={[106, 34]} w={6} /></>,
  'dolly-zoom': <>{[0, 1, 2, 3].map((i) => <rect key={i} x={4 + i * 13} y={3 + i * 11} width={112 - i * 26} height={94 - i * 22} fill={i % 2 ? A : B} stroke={L} strokeWidth="1.5" />)}<Man x={60} y={96} h={70} f={W} /><Arr from={[28, 50]} to={[8, 50]} /><Arr from={[92, 50]} to={[112, 50]} /></>,
  hyperlapse: <><Fill f={B} d="M42 78V20H56V8H66V20H78V78z" /><Fill f={B} o={0.6} d="M8 78V46H34V78zM86 78V38H112V78z" /><Line s={L} w={3} d="M0 88Q60 74 120 92" /><Line s="#ff8a70" w={3} d="M0 95Q60 80 120 99" /><g opacity=".3"><Frame x={6} y={26} w={50} h={42} /></g><g opacity=".6"><Frame x={22} y={19} w={58} h={48} /></g><Frame x={38} y={12} w={66} h={54} /><Arr from={[10, 12]} to={[36, 6]} via={[20, 5]} w={3} /></>,
  'one-take': <><R x={6} y={8} w={50} h={38} /><R x={64} y={8} w={50} h={38} /><R x={6} y={54} w={50} h={38} /><R x={64} y={54} w={50} h={38} /><R x={54} y={20} w={12} h={14} /><R x={82} y={44} w={14} h={12} /><R x={54} y={66} w={12} h={14} /><Line s={HI} w={4} d="M20 27H78Q89 27 89 38V62Q89 73 78 73H40" /><Arr from={[44, 73]} to={[22, 73]} /><Cam x={18} y={27} k={0.8} /></>,
  sequence: <>{([[8, 10], [64, 10], [8, 54], [64, 54]] as Pt[]).map(([x, y], i) => <g key={i}><R x={x} y={y} w={48} h={36} f={i % 3 ? B : L} r={3} /></g>)}<Fill f={A} d="M8 46V38L22 24L34 38L44 30L56 40V46z" /><Man x={88} y={46} h={26} f={W} /><Fill f={INK} d="M12 90Q14 78 32 78T52 90z" /><Dot x={32} y={71} r={11} f={L} /><Dot x={28.5} y={69.5} r={1.6} f={INK} /><Dot x={35.5} y={69.5} r={1.6} f={INK} /><Line s={INK} w={1.6} d="M28 75Q32 77.5 36 75" /><Man x={80} y={90} h={20} /><Man x={95} y={90} h={20} /><Arr from={[50, 28]} to={[70, 28]} w={3} /><Arr from={[68, 46]} to={[50, 58]} w={3} /><Arr from={[50, 72]} to={[70, 72]} w={3} /></>,
  // F. Photography
  'photo-support': <><R x={0} y={88} w={120} h={12} /><Dot x={36} y={28} r={9} f={INK} /><Line s={INK} w={11} d="M36 44V64" /><Line s={INK} w={8} d="M34 66L28 88M38 66L44 88" /><Line s={INK} w={5} d="M38 44L52 54L70 50" /><Line s={L} w={5} d="M72 44V88" /><Cam x={72} y={34} k={1.3} /><Frame x={96} y={22} w={18} h={24} o={0.8} /></>,
  'photo-angles': <><Cam x={60} y={16} k={1.3} rot={90} /><Fill f={L} o={0.3} d="M60 30L22 74H98z" /><ellipse cx="60" cy="78" rx="42" ry="13" fill={W} /><ellipse cx="60" cy="77" rx="25" ry="7" fill={B} /><Cam x={13} y={90} k={0.9} rot={-24} /></>,
  'photo-panorama': <><Hills /><R x={0} y={80} w={120} h={20} f={INK} o={0.3} /><Frame x={5} y={26} w={42} h={56} o={0.6} /><Frame x={38} y={26} w={44} h={56} /><Frame x={73} y={26} w={42} h={56} o={0.6} /><Arr from={[14, 14]} to={[106, 14]} /></>,
  'photo-timelapse': <>{([[14, 62, 0.25], [32, 36, 0.45], [60, 24, 1], [88, 36, 0.45], [106, 62, 0.25]] as const).map(([x, y, o]) => <Dot key={x} x={x} y={y} r={9} f={L} o={o} />)}<Arr from={[18, 40]} to={[102, 40]} via={[60, -22]} w={3} /><Fill d="M0 100V78L34 58L62 76L92 56L120 74V100z" /></>,
  'photo-slow-shutter': <><Fill f={INK} o={0.55} d="M0 0H34L40 58L22 100H0zM120 0H86L80 58L98 100H120z" />{[42, 50, 58, 66, 74].map((x, i) => <Line key={x} s={W} o={0.55 + (i % 2) * 0.4} w={6} d={`M${x} 0Q${x + 1} 50 ${60 + (x - 58) * 1.7} 86`} />)}<ellipse cx="60" cy="92" rx="44" ry="9" fill={L} /></>,
}

export const hasArt = (id: string) => id in art

export function Art({ id, section, wide = false }: { id: string; section: string; wide?: boolean }) {
  return (
    <svg className={`art art-${section}`} viewBox={wide ? '-40 0 200 100' : '0 0 120 100'} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect x="-40" width="200" height="100" fill={A} />
      {art[id]}
    </svg>
  )
}
