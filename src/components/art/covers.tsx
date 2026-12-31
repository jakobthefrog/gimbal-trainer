import type { ReactNode } from 'react'
import { Arr, HI, W, type Pt } from './shapes'
import { Above, ArmLever, Behind, C1, C3, LockBox, Mt3, OK, Packed, Remote, Zoom } from './mt3'
import { PanPose, RollPose, TiltPose, View } from './modes'

/**
 * One cover per chapter, 240 x 300. Cards crop it in different shapes, so what matters stays between y 50 and 250.
 * Yellow is the movement of the shot. The white corners are the camera's frame.
 */
const p = (id: string) => `url(#p-${id})`
const INK = '#0f1318'
const Full = ({ f, o = 1 }: { f: string; o?: number }) => <rect width="240" height="300" fill={f} opacity={o} />
const Glow = ({ x, y, r, f = 'glow', o = 1 }: { x: number; y: number; r: number; f?: string; o?: number }) => <circle cx={x} cy={y} r={r} fill={p(f)} opacity={o} />
const Corners = ({ x, y, w, h, o = 1, c = 14 }: { x: number; y: number; w: number; h: number; o?: number; c?: number }) => (
  <path d={`M${x} ${y + c}V${y}H${x + c}M${x + w - c} ${y}H${x + w}V${y + c}M${x + w} ${y + h - c}V${y + h}H${x + w - c}M${x + c} ${y + h}H${x}V${y + h - c}`} fill="none" stroke={W} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity={o} />
)
const Go = (a: { from: Pt; to: Pt; via?: Pt; w?: number }) => <Arr w={3.6} {...a} />

/** Standing figure. x is the centre, y the ground, h the height. */
const Person = ({ x, y, h, f = INK, o = 1, rim }: { x: number; y: number; h: number; f?: string; o?: number; rim?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} opacity={o}>
    <g fill={f}><circle cy="-91" r="8" /><path d="M-4 -84Q-14 -82 -16 -70L-18 -44Q-15 -40 -13 -44L-11 -60L-11 -36L-9 0H-2L0 -34L2 0H9L11 -36L11 -60L13 -44Q15 -40 18 -44L16 -70Q14 -82 4 -84z" /></g>
    {rim && <path d="M6 -97Q10 -91 6 -85M8 -82Q15 -79 16.500 -69L18 -46M11 -36L9 -2" fill="none" stroke={rim} strokeWidth="1.800" strokeLinecap="round" />}
  </g>
)
/** Walking to the right. With `rig`, carrying the gimbal. */
const Walk = ({ x, y, h, f = INK, o = 1, rig }: { x: number; y: number; h: number; f?: string; o?: number; rig?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} opacity={o} stroke={f} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 -48L11 -27L7 -4H15M-1 -48L-7 -25L-21 -8L-17 -3" strokeWidth="8" /><path d="M-6 -83Q4 -88 9 -80L10 -46H-7z" fill={f} strokeWidth="2" /><circle cx="4" cy="-93" r="8" fill={f} stroke="none" />
    {rig ? <><path d="M5 -76L13 -62L25 -63" strokeWidth="6" /><path d="M26 -54V-72" stroke="#c9d3db" strokeWidth="4" /><path d="M18 -86H32V-75H18z" fill={C1} strokeWidth="1.500" /><path d="M33 -83H42V-77H33z" fill={C3} stroke="none" /></>
      : <path d="M4 -78L15 -63L24 -59M1 -78L-11 -64L-12 -50" strokeWidth="6" />}
  </g>
)
const Peaks = ({ y = 190, c = ['#8d8096', '#5b5a78', '#2d3350', '#161c2e'] }: { y?: number; c?: string[] }) => (
  <g transform={`translate(0 ${y - 190})`}>
    <path fill={c[0]} d="M0 160L30 128L52 146L92 92L118 124L146 104L188 146L214 126L240 150V310H0z" /><path fill={W} opacity=".5" d="M92 92L79 110L88 108L94 116L102 108L108 112z" />
    <path fill={c[1]} d="M0 182L38 150L70 174L112 138L160 180L204 148L240 172V310H0z" />
    <path fill={c[2]} d="M0 196L50 172L98 198L150 172L196 200L240 180V310H0z" />{c[3] && <path fill={c[3]} d="M0 222Q60 200 120 214T240 206V310H0z" />}
  </g>
)
const Pine = ({ x, y, h, f }: { x: number; y: number; h: number; f: string }) => <path fill={f} transform={`translate(${x} ${y}) scale(${h / 100})`} d="M0 -100L14 -72H7L21 -46H12L28 -16H4V0H-4V-16H-28L-12 -46H-21L-7 -72H-14z" />
const Pines = ({ y, h, f, n = 9, s = 0 }: { y: number; h: number; f: string; n?: number; s?: number }) => <>{Array.from({ length: n }, (_, i) => <Pine key={i} x={(i * 240) / (n - 1) + ((i * 37 + s) % 13) - 6} y={y + ((i * 11 + s) % 9)} h={h * (0.78 + ((i * 53 + s) % 40) / 100)} f={f} />)}</>
const Trunks = ({ f, xs, w = 16 }: { f: string; xs: number[]; w?: number }) => <>{xs.map((x) => <path key={x} fill={f} d={`M${x - w / 2} 0H${x + w / 2}L${x + w * 0.6} 262H${x - w * 0.6}z`} />)}</>
const LIT = ['#ffd58a', '#f5a55c', '#8fd3ef', '#ffe9bd']
const Tower = ({ x, y, w, h, lit = 0.5, f = 'tower', s = 1, cell = 11 }: { x: number; y: number; w: number; h: number; lit?: number; f?: string; s?: number; cell?: number }) => {
  const cols = Math.floor((w - 6) / cell), rows = Math.floor((h - 10) / (cell * 1.25))
  return <><rect x={x} y={y} width={w} height={h} fill={p(f)} />{Array.from({ length: cols * rows }, (_, i) => { const k = (i * 7919 + s * 104729) % 97; return k / 97 < lit && <rect key={i} x={x + 5 + (i % cols) * cell} y={y + 7 + Math.floor(i / cols) * cell * 1.25} width={cell * 0.55} height={cell * 0.72} fill={LIT[k % 4]} opacity={0.35 + (k % 6) / 10} /> })}</>
}
const City = ({ y = 190, lit = 0.5 }: { y?: number; lit?: number }) => <><Tower x={-6} y={y - 120} w={48} h={122} lit={lit} s={2} /><Tower x={46} y={y - 78} w={40} h={80} lit={lit} s={5} /><Tower x={90} y={y - 146} w={44} h={148} lit={lit} s={3} /><Tower x={138} y={y - 92} w={46} h={94} lit={lit} s={7} /><Tower x={188} y={y - 132} w={58} h={134} lit={lit} s={4} /></>
const Bokeh = ({ d }: { d: [number, number, number, number][] }) => <>{d.map(([x, y, r, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={LIT[c]} opacity=".42" />)}</>
/** Light mirrored on wet ground or water. */
const Mirror = ({ x, y, w, h, f, o = 0.4 }: { x: number; y: number; w: number; h: number; f: string; o?: number }) => <>{Array.from({ length: 7 }, (_, i) => <rect key={i} x={x - w * (0.5 - (i % 3) * 0.07)} y={y + (i * h) / 7} width={w * (1 - (i % 3) * 0.16)} height={h / 14} rx={h / 28} fill={f} opacity={o * (1 - i / 8)} />)}</>
/** A corridor in one-point perspective, with light at its end. */
const Hall = ({ e = 46, cy = 140 }: { e?: number; cy?: number }) => {
  const l = 120 - e, r = 120 + e, t = cy - e * 1.35, b = cy + e * 1.35
  return <><Full f="#2a201a" /><path fill={p('wall')} d={`M0 0L${l} ${t}V${b}L0 300z`} /><path fill={p('wall2')} d={`M240 0L${r} ${t}V${b}L240 300z`} /><path fill="#4a3322" d={`M0 0H240L${r} ${t}H${l}z`} /><path fill={p('ground')} d={`M0 300H240L${r} ${b}H${l}z`} /><rect x={l} y={t} width={e * 2} height={b - t} fill={p('lamp')} /><path fill="#ffdf9c" opacity=".28" d={`M${l} ${b}H${r}L${r + 46} 300H${l - 46}z`} />
    <path d={[0.3, 0.6].map((k) => `M${l * k} ${t * k}V${300 - (300 - b) * k}M${240 - l * k} ${t * k}V${300 - (300 - b) * k}`).join('')} stroke="#120d0a" strokeWidth="2.500" opacity=".5" /></>
}
const Studio = ({ s, children }: { s: 'A' | 'B'; children: ReactNode }) => <g className={`art-${s}`}><Full f="var(--art-a)" /><path d="M0 214Q120 200 240 214V300H0z" fill="#000" opacity=".2" /><Full f={p('spot')} />{children}</g>
const Runner = ({ x, y, h, o = 1 }: { x: number; y: number; h: number; o?: number }) => <g transform={`translate(${x} ${y}) scale(${h / 100})`} opacity={o} stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx="13" cy="-90" r="8.500" fill={INK} stroke="none" /><path d="M7 -76L-3 -46" strokeWidth="15" /><path d="M-3 -44L17 -31L9 -6M-4 -44L-15 -22L-37 -23" strokeWidth="8.500" /><path d="M8 -76L24 -59L36 -68M5 -75L-15 -67L-20 -50" strokeWidth="6.500" /></g>
const Lake = ({ y = 200 }: { y?: number }) => <><rect y={y} width="240" height={300 - y} fill={p('water')} /><Mirror x={150} y={y + 6} w={62} h={80} f="#ffd9a0" /></>

export const coverArt: Record<string, ReactNode> = {
  // A. Know your gimbal
  parts: <Studio s="A"><Mt3 x={122} y={128} k={0.98} on={['tilt-motor', 'pan-motor']} /></Studio>,
  axes: <Studio s="A"><Behind x={112} y={154} k={0.9} on={['tilt-motor', 'roll-motor', 'pan-motor']} /><Go from={[202, 132]} to={[200, 74]} via={[218, 100]} /><Go from={[78, 184]} to={[70, 138]} via={[56, 164]} /><Go from={[140, 204]} to={[184, 190]} via={[166, 206]} /></Studio>,
  'locks-and-levers': <Studio s="A"><Zoom x={92} y={108} r={56}><LockBox open={false} /></Zoom><Zoom x={156} y={196} r={50}><ArmLever open /></Zoom></Studio>,
  folding: <Studio s="A"><Packed x={120} y={124} k={1.05} /><Go from={[66, 70]} to={[166, 66]} via={[116, 34]} /></Studio>,
  'mount-r5': <Studio s="A"><g transform="translate(0 -34)"><Mt3 x={106} y={118} k={1.05} only="camera" /></g><Mt3 x={106} y={176} k={1.05} load="base" /><Go from={[204, 82]} to={[204, 136]} /></Studio>,
  'balance-tilt': <Studio s="A"><Mt3 x={112} y={124} rot={-26} o={0.25} only="camera" /><Mt3 x={112} y={124} rot={8} on={['tilt-motor']} /><Go from={[210, 74]} to={[208, 162]} via={[228, 118]} /></Studio>,
  'balance-roll': <Studio s="A"><Behind x={108} y={168} k={1.05} rot={-12} o={0.25} only="camera" /><Behind x={108} y={168} k={1.05} rot={9} on={['roll-motor']} /><Go from={[52, 70]} to={[186, 62]} via={[122, 26]} /></Studio>,
  'balance-pan': <Studio s="A"><Above x={112} y={176} k={1.02} rot={-22} o={0.25} only="camera" /><Above x={112} y={176} k={1.02} rot={10} on={['pan-motor']} /><Go from={[54, 72]} to={[182, 66]} via={[116, 26]} /></Studio>,
  'final-check': <Studio s="A"><Remote x={120} y={150} k={1.25}>{['Tilt', 'Roll', 'Pan'].map((t, i) => <g key={t}><text x="-30" y={-46 + i * 23} fontSize="11" fontWeight="700" fill={W}>{t}</text><rect x="-2" y={-54 + i * 23} width="32" height="10" rx="5" fill={OK} /></g>)}</Remote></Studio>,
  'mount-phone': <Studio s="A"><Behind x={116} y={158} k={1.12} load="phone" /></Studio>,
  'save-profile': <Studio s="A"><g transform="rotate(-5 120 150)"><rect x="52" y="64" width="136" height="172" rx="8" fill="#f5f0ea" /><path d="M72 92H128" stroke={C1} strokeWidth="6" strokeLinecap="round" />{['#ff9a57', '#ff9a57', '#6cc0ff', '#4fd6b0'].map((c, i) => <g key={i}><circle cx="78" cy={124 + i * 27} r="6" fill={c} /><path d={`M94 ${124 + i * 27}H${[164, 148, 170, 142][i]}`} stroke="#b9b1a5" strokeWidth="5" strokeLinecap="round" /></g>)}</g></Studio>,

  // B. The remote and modes
  remote: <Studio s="B"><g transform="rotate(8 120 150)"><Remote x={120} y={150} k={1.3}><View x={-35} y={-54} w={70} /></Remote></g></Studio>,
  'mode-pf': <Studio s="B"><PanPose x={118} y={150} k={0.98} h={16} c={16} on={['pan-motor']} /><Go from={[64, 56]} to={[186, 60]} via={[128, 18]} /></Studio>,
  'mode-ptf': <Studio s="B"><TiltPose x={118} y={122} k={0.88} h={-16} c={-16} on={['tilt-motor', 'pan-motor']} /><Go from={[212, 142]} to={[196, 62]} via={[224, 100]} /></Studio>,
  'mode-pov': <Studio s="B"><RollPose x={100} y={156} k={0.95} h={16} c={16} on={['roll-motor', 'tilt-motor', 'pan-motor']} /><Go from={[52, 70]} to={[192, 70]} via={[122, 18]} /></Studio>,
  'mode-custom': <Studio s="B"><TiltPose x={108} y={124} k={0.86} h={18} o={0.25} /><TiltPose x={108} y={124} k={0.86} h={-14} /><Corners x={28} y={56} w={184} h={132} /></Studio>,
  'mode-sport': <><Full f={p('gold')} /><Glow x={196} y={126} r={84} /><rect y="212" width="240" height="88" fill={p('ground')} /><path d="M10 122H92M0 146H74M16 170H88M4 194H66" stroke={HI} strokeWidth="4" strokeLinecap="round" opacity=".95" /><Runner x={134} y={226} h={128} /></>,
  'mode-inception': <><g transform="rotate(34 120 146) translate(-60 -66) scale(1.5 1.45)"><Hall cy={146} e={34} /></g><Person x={120} y={176} h={56} /><Go from={[64, 112]} to={[180, 118]} via={[124, 40]} /><Go from={[176, 184]} to={[62, 178]} via={[116, 254]} /></>,
  'ai-tracking': <><Full f={p('night')} /><City y={186} lit={0.4} /><rect y="186" width="240" height="114" fill={p('wet')} /><Bokeh d={[[30, 168, 11, 0], [58, 178, 8, 1], [206, 170, 12, 2], [180, 180, 7, 3]]} /><Person x={118} y={236} h={128} rim="#ffd58a" /><path d="M80 126V104H102M134 104H156V126M156 222V244H134M102 244H80V222" stroke={OK} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>,
  'mode-choice': <Studio s="B"><View x={32} y={66} w={104} pan={10} /><View x={104} y={122} w={104} tilt={-10} /><View x={32} y={178} w={104} roll={18} /></Studio>,

  // C. First shots
  'smooth-walk': <><Full f={p('gold')} /><Glow x={176} y={136} r={92} /><path d="M0 178Q60 160 130 176T240 164V300H0z" fill="#9a6a34" /><path d="M0 214Q90 200 240 212V300H0z" fill={p('grass')} /><Walk x={98} y={232} h={128} rig /><path d="M20 132H124M160 132H226" stroke={HI} strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round" /></>,
  'static-hold': <><Full f={p('dusk')} /><Glow x={150} y={150} r={74} /><Peaks y={196} c={['#94809a', '#5f5b7c', '#2f3552', '']} /><Lake y={212} /><Corners x={30} y={62} w={180} h={176} /><circle cx="44" cy="76" r="4" fill="#ff5b4d" /></>,
  'push-in': <><Hall e={48} cy={146} /><Person x={120} y={212} h={104} /><Corners x={22} y={56} w={196} h={188} o={0.55} /><Corners x={62} y={92} w={116} h={124} /><Go from={[24, 58]} to={[54, 84]} /><Go from={[216, 58]} to={[186, 84]} /><Go from={[24, 242]} to={[54, 222]} /><Go from={[216, 242]} to={[186, 222]} /></>,
  'pull-out': <><Full f={p('dawn')} /><Glow x={70} y={120} r={80} /><Peaks y={186} c={['#b9a79c', '#8a8686', '#565f66', '#2b3238']} /><Person x={132} y={222} h={42} /><Corners x={102} y={172} w={60} h={58} /><Corners x={30} y={60} w={180} h={186} o={0.6} /><Go from={[98, 168]} to={[56, 96]} /><Go from={[166, 168]} to={[194, 96]} /></>,
  pan: <><Full f={p('dusk')} /><Glow x={196} y={152} r={80} /><Peaks y={196} /><Corners x={18} y={92} w={92} h={96} o={0.5} /><Corners x={128} y={92} w={94} h={96} /><Go from={[44, 220]} to={[196, 218]} via={[122, 246]} /></>,
  'tilt-reveal': <><Full f={p('night')} /><Glow x={190} y={70} r={70} f="cool" o={0.6} /><path d="M58 300L86 24H154L182 300z" fill={p('tower')} />{Array.from({ length: 60 }, (_, i) => { const r = Math.floor(i / 5), y = 40 + r * 21, w = 52 + r * 7.6; return (i * 29) % 7 < 4 && <rect key={i} x={120 - w / 2 + ((i % 5) * w) / 5 + 2} y={y} width={w / 8} height="11" fill={LIT[(i * 3) % 4]} opacity=".75" /> })}<Tower x={-14} y={150} w={56} h={150} s={9} lit={0.35} /><Tower x={200} y={182} w={56} h={120} s={3} lit={0.35} /><Corners x={48} y={52} w={144} h={82} /><Corners x={48} y={172} w={144} h={82} o={0.45} /><Go from={[212, 222]} to={[212, 84]} /></>,
  'side-tracking': <><Full f={p('gold')} /><Glow x={120} y={134} r={110} /><Trunks f="#b06f35" xs={[28, 76, 158, 206]} w={10} /><rect y="224" width="240" height="76" fill={p('ground')} /><Walk x={118} y={240} h={122} /><Trunks f="#24170f" xs={[6, 224]} w={28} /><Corners x={62} y={92} w={116} h={156} /><Go from={[62, 268]} to={[182, 268]} /></>,
  follow: <><Full f={p('mist')} /><Glow x={120} y={118} r={84} /><Pines y={202} h={96} f="#7d9a86" n={9} /><Pines y={222} h={140} f="#43604f" n={6} s={5} /><rect y="216" width="240" height="84" fill={p('moss')} /><path d="M108 192H132L212 300H28z" fill="#d5c79f" opacity=".75" /><Pine x={6} y={282} h={236} f="#14221b" /><Pine x={236} y={282} h={226} f="#14221b" /><Person x={120} y={244} h={104} /><Go from={[64, 276]} to={[88, 226]} /><Go from={[176, 276]} to={[152, 226]} /></>,

  // D. Building skills
  lead: <><Full f={p('night')} /><Glow x={120} y={128} r={90} o={0.55} /><City y={204} lit={0.55} /><rect y="204" width="240" height="96" fill={p('wet')} /><Mirror x={120} y={212} w={70} h={80} f="#ffc675" /><Bokeh d={[[22, 186, 14, 1], [48, 194, 9, 0], [212, 184, 15, 2], [188, 196, 8, 0]]} /><Person x={120} y={250} h={150} rim="#ffd58a" /><circle cx="120" cy="114" r="8.500" fill="#d9a07c" /><path d="M110.500 112Q112 101 120 101T129.500 112Q124 106 110.500 112" fill={INK} /><Go from={[70, 176]} to={[42, 248]} /><Go from={[170, 176]} to={[198, 248]} /></>,
  orbit: <><Full f={p('dawn')} /><Glow x={168} y={112} r={72} /><Peaks y={166} c={['#c3b0a2', '#9a9390', '#6d7376', '']} /><rect y="190" width="240" height="110" fill="#a99a86" /><ellipse cx="120" cy="224" rx="92" ry="34" fill="#c4b59d" /><ellipse cx="120" cy="224" rx="92" ry="34" fill="none" stroke={HI} strokeWidth="3.500" strokeDasharray="10 9" strokeLinecap="round" /><Person x={120} y={232} h={118} /><Go from={[112, 258]} to={[196, 240]} via={[162, 260]} w={4.5} /></>,
  'foreground-reveal': <><Full f={p('dusk')} /><Glow x={176} y={148} r={76} /><Peaks y={194} c={['#94809a', '#5f5b7c', '#2f3552', '']} /><Lake y={210} /><Person x={168} y={238} h={92} /><path fill="#0b0f12" d="M-10 0H96Q124 26 98 52Q134 78 104 108Q138 140 102 168Q128 202 98 230Q112 268 84 300H-10z" /><path d="M20 40Q58 60 74 96M14 132Q54 140 82 172M10 214Q46 216 66 244" stroke="#26343a" strokeWidth="5" fill="none" strokeLinecap="round" /><Go from={[48, 150]} to={[136, 150]} w={4.5} /></>,
  'low-angle': <><Full f={p('day')} /><Glow x={168} y={86} r={92} /><Tower x={-10} y={40} w={50} h={270} f="tower" lit={0} /><path d="M66 300L96 142Q92 92 112 84H138Q158 92 154 142L190 300H146L126 176L112 300z" fill={INK} /><path d="M98 96L80 170M152 96L172 168" stroke={INK} strokeWidth="13" strokeLinecap="round" /><circle cx="125" cy="66" r="14" fill={INK} /><Go from={[214, 250]} to={[206, 128]} via={[226, 188]} /></>,
  'rise-descend': <><Full f={p('mist')} /><Glow x={74} y={92} r={80} /><Peaks y={184} c={['#a9bbb0', '#7f988d', '#4f6b60', '#22342d']} /><Pines y={262} h={78} f="#16241e" n={8} /><Corners x={42} y={62} w={118} h={74} /><Corners x={42} y={166} w={118} h={74} o={0.5} /><Go from={[192, 236]} to={[192, 74]} /></>,
  'parallax-slide': <><Full f={p('mist')} /><Glow x={136} y={126} r={92} /><Pines y={206} h={90} f="#a3b6a4" n={10} /><Pines y={222} h={126} f="#5f7c69" n={6} s={3} /><rect y="216" width="240" height="84" fill={p('moss')} /><Person x={128} y={238} h={82} /><Trunks f="#101a15" xs={[30, 206]} w={34} /><Go from={[152, 74]} to={[112, 74]} w={2.8} /><Go from={[196, 266]} to={[62, 266]} w={5} /></>,
  vertical: <><Full f={p('night')} /><City y={200} lit={0.6} /><rect y="200" width="240" height="100" fill={p('wet')} /><Mirror x={120} y={206} w={90} h={80} f="#8fd3ef" /><Person x={120} y={238} h={110} rim="#8fd3ef" /><path fillRule="evenodd" fill="#05080f" opacity=".62" d="M0 0H240V300H0zM66 54V246H174V54z" /><Corners x={66} y={54} w={108} h={192} /></>,
  'slow-motion': <><Full f={p('gold')} /><Glow x={120} y={176} r={104} /><rect y="216" width="240" height="84" fill={p('water')} /><Mirror x={120} y={222} w={96} h={70} f="#ffe2a8" o={0.6} /><Runner x={44} y={214} h={62} o={0.3} /><Runner x={78} y={184} h={62} o={0.5} /><Runner x={120} y={166} h={72} /><Runner x={164} y={184} h={62} o={0.5} /><Runner x={200} y={214} h={62} o={0.3} /><Go from={[28, 134]} to={[212, 134]} via={[120, 4]} /></>,

  // E. Advanced
  'inception-roll': <><g transform="rotate(-28 120 146) translate(-60 -66) scale(1.5 1.45)"><Hall cy={146} e={26} /></g><g transform="rotate(-28 120 146)"><Person x={120} y={180} h={62} /></g><Go from={[190, 196]} to={[166, 72]} via={[232, 122]} /><Go from={[50, 98]} to={[74, 222]} via={[8, 172]} /></>,
  'whip-pan': <><Full f={p('night')} />{Array.from({ length: 34 }, (_, i) => <rect key={i} x={((i * 71) % 170) - 40} y={34 + i * 7} width={80 + ((i * 47) % 120)} height={1.5 + (i % 4) * 1.6} rx="3" fill={LIT[(i * 3) % 4]} opacity={0.25 + (i % 5) * 0.14} />)}<Person x={52} y={236} h={124} /><Person x={194} y={236} h={124} f={W} o={0.92} /><Go from={[82, 150]} to={[164, 150]} w={5} /></>,
  'matched-movement': <><Full f={p('dawn')} /><Peaks y={196} c={['#b9a79c', '#8a8686', '#565f66', '#2b3238']} /><svg x="120" y="0" width="120" height="300" viewBox="120 0 120 300"><Full f={p('night')} /><City y={214} /><rect y="214" width="240" height="90" fill={p('wet')} /></svg><path d="M120 0V300" stroke={W} strokeWidth="2.500" /><Walk x={70} y={238} h={92} /><Walk x={176} y={238} h={92} f="#05080f" /><Go from={[36, 112]} to={[206, 112]} w={5} /></>,
  'dolly-zoom': <><Hall e={26} cy={136} /><Corners x={74} y={82} w={92} h={106} o={0.7} /><Person x={120} y={258} h={164} rim="#f0b45e" /><Go from={[66, 150]} to={[24, 150]} /><Go from={[174, 150]} to={[216, 150]} /></>,
  hyperlapse: <><Full f={p('dusk')} /><City y={206} lit={0.6} /><rect y="206" width="240" height="94" fill="#0b1018" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-10 + i * 4} ${300 - i * 5}Q${84 + i * 5} ${236 - i * 4} 128 208`} stroke={i % 2 ? '#ff6f52' : '#ffb27a'} strokeWidth={3 - i * 0.3} fill="none" opacity=".9" />)}{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${250 - i * 4} ${296 - i * 6}Q${166 - i * 3} ${238 - i * 4} 134 208`} stroke="#ffeec2" strokeWidth={3 - i * 0.3} fill="none" opacity=".9" />)}<Corners x={24} y={84} w={100} h={104} o={0.35} /><Corners x={56} y={72} w={118} h={122} o={0.6} /><Corners x={90} y={58} w={128} h={138} /><Go from={[34, 62]} to={[80, 50]} via={[54, 48]} /></>,
  'one-take': <><Full f="#1d2a2c" /><g fill="#3c5352">{[[20, 50, 88, 82], [128, 50, 92, 58], [20, 152, 62, 96], [102, 128, 118, 120]].map(([x, y, w, h]) => <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} rx="3" />)}</g><g fill={p('lamp')} opacity=".7"><rect x="28" y="58" width="72" height="66" /><rect x="110" y="136" width="102" height="104" /></g><g fill="#3c5352"><rect x="100" y="76" width="36" height="20" /><rect x="166" y="100" width="20" height="38" /><rect x="76" y="186" width="34" height="20" /></g><path d="M48 92C96 62 116 100 150 78S184 120 172 154S146 214 108 196S62 196 50 226" stroke={HI} strokeWidth="4" fill="none" strokeLinecap="round" /><Go from={[58, 206]} to={[48, 232]} /><circle cx="46" cy="93" r="7" fill={W} /></>,
  sequence: <><Full f="#ded4c5" /><g transform="rotate(-3 120 150)">{([[24, 58, 'dusk'], [126, 58, 'night'], [24, 152, 'gold'], [126, 152, 'mist']] as const).map(([x, y, s], i) => <svg key={s} x={x} y={y} width="92" height="82" viewBox="0 0 92 82"><rect width="92" height="82" fill={W} /><svg x="5" y="5" width="82" height="58" viewBox="0 96 240 170"><Full f={p(s)} />{i === 0 && <Peaks />}{i === 1 && <><City y={220} /><rect y="220" width="240" height="80" fill={p('wet')} /><Person x={120} y={262} h={120} /></>}{i === 2 && <><Glow x={120} y={176} r={90} /><circle cx="120" cy="174" r="42" fill={INK} /><path d="M52 270Q56 214 120 214T188 270z" fill={INK} /></>}{i === 3 && <><Pines y={236} h={120} f="#43604f" n={6} /><Walk x={120} y={262} h={92} /></>}</svg><path d={`M9 72H${[52, 66, 44, 60][i]}`} stroke="#9c9184" strokeWidth="3" strokeLinecap="round" /></svg>)}</g></>,

  // F. Photography
  'photo-support': <><Full f={p('dusk')} /><Glow x={86} y={152} r={72} /><Peaks y={194} c={['#94809a', '#5f5b7c', '#2f3552', '']} /><path d="M0 238Q120 222 240 238V300H0z" fill="#10141f" /><Person x={74} y={250} h={122} rim="#f4c480" /><Mt3 x={164} y={132} k={0.56} legs /></>,
  'photo-angles': <><Full f={p('table')} /><path d="M0 84H240M0 168H240M0 250H240" stroke="#5f3a20" strokeWidth="2" opacity=".5" /><circle cx="124" cy="160" r="64" fill="#000" opacity=".22" /><circle cx="118" cy="152" r="62" fill="#f7f1e8" /><circle cx="118" cy="152" r="44" fill="#e8ddcd" /><circle cx="118" cy="152" r="32" fill="#4a2a17" /><path d="M118 134Q138 132 134 152T118 172Q100 168 104 150T118 134" fill="none" stroke="#e8c79a" strokeWidth="5" /><path d="M192 90V214" stroke="#d7dde2" strokeWidth="6" strokeLinecap="round" /><ellipse cx="192" cy="90" rx="8" ry="13" fill="#d7dde2" /><Corners x={30} y={62} w={180} h={180} /></>,
  'photo-panorama': <><Full f={p('dawn')} /><Glow x={60} y={126} r={86} /><Peaks y={194} c={['#c3aa98', '#94888a', '#565f72', '#262c3c']} />{[12, 84, 156].map((x, i) => <Corners key={x} x={x} y={88} w={74} h={126} o={i === 1 ? 1 : 0.6} />)}<Go from={[34, 66]} to={[206, 66]} /></>,
  'photo-timelapse': <><Full f={p('night')} />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${120 - (24 + i * 13)} 214A${24 + i * 13} ${24 + i * 13} 0 0 1 ${120 + 24 + i * 13} 214`} fill="none" stroke={LIT[i % 4]} strokeWidth={i % 3 ? 1.2 : 2} strokeDasharray={`${50 + ((i * 31) % 70)} ${16 + ((i * 17) % 40)}`} strokeDashoffset={i * 23} opacity=".8" />)}<Glow x={120} y={216} r={72} o={0.5} /><path d="M0 218L44 184L78 212L122 170L166 214L202 190L240 216V300H0z" fill="#070b14" /><Go from={[34, 146]} to={[206, 146]} via={[120, 18]} /></>,
  'photo-slow-shutter': <><Full f={p('mist')} /><path d="M0 0H86L98 190L70 300H0zM240 0H152L144 190L176 300H240z" fill="#1c2a25" /><path d="M0 0H62L78 150L40 300H0zM240 0H180L166 150L206 300H240z" fill="#0f1815" /><path d="M86 0H152L146 196Q160 222 196 230V300H40V234Q86 222 96 196z" fill={p('falls')} />{[94, 104, 114, 124, 134, 143].map((x, i) => <path key={x} d={`M${x} 0Q${x + (i % 2 ? 3 : -2)} 110 ${120 + (x - 119) * 0.9} 206`} stroke="#8fb0b4" strokeWidth={1.5 + (i % 3)} fill="none" opacity=".5" />)}<ellipse cx="120" cy="238" rx="96" ry="22" fill={W} opacity=".75" /><Corners x={34} y={58} w={172} h={190} /></>,
}
