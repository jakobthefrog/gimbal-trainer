import type { ReactNode } from 'react'
import { Arr, HI, W, type Pt } from './shapes'
import { RED } from './mt3'
import { Figure, TopFigure } from './figure'
import { City, Corners, Full, Glow, Hall, INK, Lake, Peaks, Person, Pines, Tower, Trunks, p } from './scenery'

/**
 * Pictures for the First shots lessons, as "s/name". Drawn in the band y 75 to 240 of the 240 x 300 cover canvas.
 * Outdoors from the side, on a dark floor from above, and with white corners for what the camera films. Yellow is movement, red is the mistake.
 */
export const SAND = '#f6dcb4'
export const Go = (a: { from: Pt; to: Pt; via?: Pt; w?: number; s?: string }) => <Arr w={3.6} {...a} />
export const Bad = (a: { from: Pt; to: Pt; via?: Pt }) => <Arr w={3.6} s={RED} {...a} />
export const Dash = ({ d, s = W, w = 2 }: { d: string; s?: string; w?: number }) => <path d={d} fill="none" stroke={s} strokeWidth={w} strokeDasharray="6 6" strokeLinecap="round" />
export const Cross = ({ x, y }: { x: number; y: number }) => <><circle cx={x} cy={y} r="10" fill={W} /><path d={`M${x - 4} ${y - 4}l8 8m0 -8l-8 8`} stroke="#b3261e" strokeWidth="3" strokeLinecap="round" /></>

/** Open ground at golden hour. People stand on y 214. */
export const Field = ({ sky = 'gold', x = 190 }: { sky?: string; x?: number }) => <><Full f={p(sky)} /><Glow x={x} y={140} r={84} /><path d="M0 184Q70 166 140 182T240 172V300H0z" fill="#8c5f32" opacity=".75" /><path d="M0 208H240V300H0z" fill={p('ground')} /></>
/** Floor from above. */
export const Floor = ({ children }: { children: ReactNode }) => <><Full f="#3a2c22" /><path d="M0 95H240M0 125H240M0 155H240M0 185H240M0 215H240" stroke="#000" strokeWidth="1.5" opacity=".25" /><Full f={p('spot')} />{children}</>
/** The lens's view from above. */
export const Cone = ({ x, y, a = 0, l = 110, w = 30 }: { x: number; y: number; a?: number; l?: number; w?: number }) => <path transform={`translate(${x} ${y}) rotate(${a})`} d={`M0 0L${l} ${-w}V${w}z`} fill={W} opacity=".16" />
export const Street = ({ children }: { children?: ReactNode }) => <><Full f={p('dawn')} /><Glow x={120} y={150} r={80} /><path fill="#8d7f78" d="M0 75H52L88 138V196L0 240zM240 75H188L152 138V196L240 240z" /><path fill="#5f5553" d="M0 75H24L52 118V214L0 240zM240 75H216L188 118V214L240 240z" /><path fill="#b7a58e" d="M88 194H152L240 250H0z" />{children}</>
const House = () => <><Full f={p('dusk')} /><Glow x={70} y={150} r={70} /><Pines y={204} h={70} f="#2b3048" n={8} /><path d="M0 204H240V300H0z" fill={p('ground')} /><path fill="#1c1a22" d="M66 206V146L120 104L174 146V206z" /><path fill="#0f0e14" d="M56 150L120 98L184 150L178 156L120 110L62 156z" /><rect x="106" y="160" width="28" height="46" fill={p('lamp')} /><g fill="#ffd58a"><rect x="78" y="158" width="18" height="18" /><rect x="144" y="158" width="18" height="18" /></g><path d="M106 206H134L156 240H84z" fill="#ffdf9c" opacity=".25" /></>
export const Watch = ({ n }: { n: string }) => <><Field x={60} /><circle cx="92" cy="160" r="45" fill={INK} /><rect x="85" y="104" width="14" height="12" rx="2" fill={INK} /><circle cx="92" cy="160" r="37" fill="#f5f0ea" /><text x="92" y="175" textAnchor="middle" fontSize={n.length > 1 ? 38 : 44} fontWeight="800" fill={INK}>{n}</text><path d="M92 123A37 37 0 0 1 129 160" stroke={HI} strokeWidth="6" fill="none" /><Corners x={162} y={134} w={56} h={50} /><circle cx="174" cy="146" r="4" fill="#ff5b4d" /></>
const Shoe = ({ x, y, r }: { x: number; y: number; r: number }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-22 0V-44H2V-24Q34 -22 36 0z" fill={INK} /><path d="M-22 0H36" stroke="#e9e2d6" strokeWidth="5" strokeLinecap="round" /></g>
const Close = ({ children }: { children?: ReactNode }) => <><Field x={200} /><g transform="translate(-8 -14)"><Figure x={92} y={330} k={2.25} rig />{children}</g></>

export const shotArt: Record<string, ReactNode> = {
  // When to use it
  's/face': <><Full f={p('night')} /><Glow x={170} y={130} r={80} o={0.6} /><path d="M58 250Q60 206 104 198H136Q180 206 182 250z" fill="#1c2636" /><rect x="107" y="176" width="26" height="30" fill="#b97f5d" /><ellipse cx="120" cy="150" rx="29" ry="36" fill="#d9a07c" /><path d="M89 152Q84 106 120 106T151 152Q146 126 128 126Q102 128 89 152z" fill={INK} /><path d="M101 144h11M128 144h11" stroke={INK} strokeWidth="3" strokeLinecap="round" /><circle cx="107" cy="152" r="3.200" fill={INK} /><circle cx="133" cy="152" r="3.200" fill={INK} /><path d="M111 172Q120 169 129 172" stroke="#7c3f33" strokeWidth="3" fill="none" strokeLinecap="round" /><Go from={[30, 98]} to={[62, 118]} /><Go from={[210, 98]} to={[178, 118]} /></>,
  's/house': <><House /><Corners x={34} y={88} w={172} h={138} /></>,
  's/cross': <><Full f={p('dawn')} /><City y={196} lit={0.15} /><path d="M0 196H240V300H0z" fill="#a2937f" /><Figure x={86} y={222} k={0.9} stride={15} t={1.2} bend={0.2} /><Go from={[116, 214]} to={[190, 214]} /><Corners x={24} y={92} w={192} h={136} /></>,
  's/away': <><Full f={p('gold')} /><Glow x={120} y={164} r={96} /><path d="M0 190H240V300H0z" fill={p('grass')} /><path d="M112 190H128L186 250H54z" fill="#d9b777" opacity=".8" /><Person x={120} y={210} h={50} /><Corners x={26} y={92} w={188} h={134} /><Go from={[148, 226]} to={[134, 202]} /></>,
  's/alone': <><Full f={p('mist')} /><Peaks y={178} c={['#a9bbb0', '#8fa79c', '#6f8a7f', '#dfe3d2']} /><Person x={148} y={218} h={26} /></>,
  's/pair': <><Street /><Person x={78} y={224} h={88} /><Person x={166} y={224} h={84} f="#3b2a3f" /><Go from={[92, 108]} to={[154, 108]} via={[122, 90]} /></>,
  's/passing': <><Full f={p('gold')} /><Glow x={120} y={150} r={96} /><path d="M0 208H240V300H0z" fill={p('ground')} /><Figure x={118} y={220} k={0.95} stride={15} t={1.2} bend={0.3} /><Trunks f="#1d130c" xs={[22, 196]} w={34} /><Go from={[176, 100]} to={[64, 100]} w={4.5} /></>,

  // Walking and holding
  's/knees': <><Field /><Figure x={112} y={216} k={1.25} rig stride={9} t={1.1} /><Go from={[66, 110]} to={[66, 158]} /><circle cx="128" cy="184" r="17" fill="none" stroke={HI} strokeWidth="3" /></>,
  's/elbows': <Close><Go from={[176, 226]} to={[132, 206]} via={[160, 200]} w={4.5} /><Go from={[46, 200]} to={[82, 196]} w={4.500} /></Close>,
  's/feet': <><Field x={120} /><Shoe x={66} y={216} r={-22} /><Shoe x={160} y={205} r={20} /><Go from={[58, 142]} to={[186, 142]} via={[122, 96]} w={4.500} /></>,
  's/level': <><Field x={120} /><Figure x={58} y={216} k={0.95} rig stride={11} t={1} o={0.4} /><Figure x={142} y={216} k={0.95} rig stride={11} t={4} /><Dash d="M20 142H226" s={HI} w={3} /><Go from={[40, 228]} to={[190, 228]} /></>,
  's/plant': <><Field /><Figure x={112} y={212} k={1.25} rig apart={14} bend={0.5} /><Go from={[108, 228]} to={[72, 228]} /><Go from={[124, 228]} to={[160, 228]} /></>,
  's/two': <Watch n="2" />, 's/ten': <Watch n="10" />,

  // Push in and pull out
  's/end-first': <><Field sky="dawn" /><Person x={206} y={216} h={88} /><Figure x={134} y={216} k={0.95} rig /><Figure x={46} y={216} k={0.95} rig o={0.4} /><Go from={[132, 229]} to={[46, 229]} /><Corners x={186} y={122} w={40} h={42} /></>,
  's/land': <><Field sky="dawn" /><Person x={206} y={216} h={88} /><Figure x={128} y={216} k={0.95} rig /><path d="M14 229H52M62 229H86M96 229H108M117 229H121" stroke={HI} strokeWidth="5" strokeLinecap="round" /></>,
  's/clear': <Floor><Dash d="M196 158H30" /><TopFigure x={170} y={158} rig /><TopFigure x={222} y={158} f={SAND} body={180} /><Go from={[150, 158]} to={[30, 158]} /><path d="M70 108q10 -14 24 -6t14 18t-20 12t-18 -24z" fill="#8d8378" /><Go from={[90, 152]} to={[90, 138]} w={2.500} /><rect x="52" y="192" width="30" height="22" rx="2" fill="#a9703c" /></Floor>,
  's/close': <><Full f={p('dawn')} /><Glow x={70} y={130} r={80} /><Peaks y={186} c={['#b9a79c', '#8a8686', '#565f66', '#2b3238']} /><Person x={120} y={300} h={196} /><Corners x={22} y={88} w={196} h={140} /></>,
  's/back': <><Field /><Person x={206} y={216} h={88} /><Figure x={104} y={216} k={1.1} rig stride={11} t={1} back /><Go from={[78, 229]} to={[22, 229]} w={4.500} /></>,
  's/arrive': <><Full f={p('dawn')} /><Glow x={70} y={130} r={80} /><Peaks y={186} c={['#b9a79c', '#8a8686', '#565f66', '#2b3238']} /><Person x={120} y={216} h={44} /><Corners x={96} y={166} w={48} h={52} o={0.6} /><Corners x={22} y={88} w={196} h={140} /><Go from={[90, 162]} to={[48, 112]} /><Go from={[150, 162]} to={[192, 112]} /></>,

  // Pan and tilt
  's/twist': <Floor><Cone x={112} y={170} a={-135} l={100} /><TopFigure x={112} y={170} k={1.25} rig body={-90} aim={-135} feet={-25} /><circle cx="214" cy="122" r="11" fill={SAND} /><Dash d="M136 158L200 128" /><Go from={[104, 104]} to={[50, 148]} via={[62, 112]} /></Floor>,
  's/unwind': <Floor><Cone x={112} y={170} a={-25} l={100} /><TopFigure x={112} y={170} k={1.25} rig body={-90} aim={-135} o={0.3} /><TopFigure x={112} y={170} k={1.25} rig body={-25} aim={-25} feet={-25} /><circle cx="214" cy="122" r="11" fill={SAND} /><Go from={[62, 108]} to={[172, 112]} via={[120, 66]} w={4.500} /></Floor>,
  's/settle': <><Full f={p('dusk')} /><Glow x={176} y={150} r={80} /><Peaks y={200} /><Corners x={16} y={104} w={100} h={100} o={0.4} /><Corners x={122} y={104} w={104} h={100} /><path d="M30 222H78M88 222H112M122 222H136M145 222H149" stroke={HI} strokeWidth="5" strokeLinecap="round" /></>,
  's/top': <><Full f={p('day')} /><Glow x={196} y={110} r={70} /><Tower x={84} y={116} w={72} h={184} lit={0.25} s={3} /><path d="M120 92V118" stroke="#16233a" strokeWidth="4" /><Corners x={28} y={84} w={184} h={124} /></>,
  's/low': <><Full f="#22304a" /><Tower x={20} y={40} w={200} h={170} lit={0.45} s={3} cell={22} /><path d="M0 206H240V300H0z" fill="#8f8474" /><rect x="102" y="160" width="36" height="48" fill={p('lamp')} /><Person x={74} y={222} h={54} /><Corners x={24} y={96} w={192} h={132} /></>,
  's/lean': <><Field sky="day" /><Tower x={186} y={60} w={60} h={156} lit={0.25} s={3} /><Figure x={88} y={216} k={1.2} rig handle={4} cam={6} o={0.25} /><Figure x={88} y={216} k={1.2} rig handle={-24} cam={-24} /><Go from={[166, 158]} to={[152, 96]} via={[174, 122]} w={4.500} /></>,

  // Side tracking and follow
  's/parallel': <Floor><TopFigure x={62} y={200} rig aim={-90} /><TopFigure x={62} y={116} f={SAND} /><Go from={[84, 200]} to={[214, 200]} /><Go from={[84, 116]} to={[214, 116]} /><Dash d="M62 136V156" /></Floor>,
  's/sideways': <Floor><Cone x={104} y={170} a={-90} l={90} w={34} /><TopFigure x={104} y={188} k={1.5} rig body={0} aim={-90} feet={0} /><TopFigure x={104} y={98} f={SAND} /><Go from={[140, 196]} to={[210, 196]} w={4.500} /></Floor>,
  's/pace': <><Field x={60} /><Figure x={96} y={218} k={1.05} stride={15} t={1.2} bend={0.3} /><Corners x={42} y={94} w={164} h={134} /><Go from={[132, 196]} to={[192, 196]} w={4.500} /></>,
  's/behind': <><Field x={120} /><Figure x={62} y={216} k={1.02} rig /><Figure x={186} y={216} k={1.02} bend={0.1} /><Dash d="M104 140H178" /><path d="M76 229H178M76 224V234M178 224V234" stroke={W} strokeWidth="2.500" strokeLinecap="round" /></>,
  's/start': <><Field x={120} /><Figure x={62} y={216} k={1.02} rig /><Figure x={150} y={216} k={1.02} bend={0.2} stride={15} t={1.2} /><Go from={[174, 196]} to={[226, 196]} w={4.500} /></>,
  's/gap': <><Field x={120} /><Figure x={54} y={216} k={1.02} rig stride={12} t={1} /><Figure x={156} y={216} k={1.02} bend={0.2} stride={14} t={1.2} /><Go from={[42, 229]} to={[104, 229]} /><Go from={[146, 229]} to={[208, 229]} /></>,
  's/corner': <Floor><path d="M0 75H122V150H0zM196 75H240V240H196z" fill="#1d1510" /><Dash d="M20 194H130Q158 194 158 168V84" /><TopFigure x={158} y={106} body={-90} f={SAND} /><TopFigure x={92} y={194} rig /><Go from={[136, 196]} to={[162, 160]} via={[162, 194]} w={4.500} /></Floor>,

  // Mistakes
  's/bounce': <><Field x={120} /><Figure x={70} y={216} k={0.95} rig stride={13} t={1.2} bend={0} /><path d="M104 138Q116 112 128 138T152 138T176 138T200 138T224 138" stroke={RED} strokeWidth="4.500" fill="none" strokeLinecap="round" /></>,
  's/sway': <Floor><Dash d="M14 158H226" /><g fill={SAND}>{[30, 78, 126, 174].map((x, i) => <ellipse key={x} cx={x} cy={i % 2 ? 190 : 126} rx="13" ry="6" />)}</g><path d="M14 158Q36 118 60 158T108 158T156 158T204 158" stroke={RED} strokeWidth="4.500" fill="none" strokeLinecap="round" /></Floor>,
  's/stop': <><Field sky="dawn" /><Person x={206} y={216} h={88} /><Figure x={128} y={216} k={0.95} rig bend={0} /><path d="M14 229H112" stroke={RED} strokeWidth="5" strokeLinecap="round" /><path d="M118 220V238" stroke={RED} strokeWidth="6" strokeLinecap="round" /></>,
  's/nothing': <><Hall e={48} cy={150} /><Person x={120} y={213} h={80} /><Corners x={32} y={94} w={176} h={128} o={0.5} /><Corners x={39} y={99} w={162} h={118} /><Cross x={190} y={112} /></>,
  's/slide': <><Field x={60} /><Dash d="M120 90V226" /><Figure x={120} y={218} k={0.95} stride={14} t={1.2} bend={0.3} o={0.25} /><Figure x={192} y={218} k={0.95} stride={14} t={1.2} bend={0.3} /><Corners x={36} y={94} w={168} h={130} /><Bad from={[126, 112]} to={[184, 112]} /></>,
  's/creep': <><Full f={p('dusk')} /><Glow x={170} y={150} r={74} /><Peaks y={194} c={['#94809a', '#5f5b7c', '#2f3552', '']} /><Lake y={208} /><Corners x={34} y={92} w={160} h={122} o={0.55} /><g transform="rotate(4 128 160)"><Corners x={50} y={104} w={160} h={122} /></g><Bad from={[40, 84]} to={[74, 98]} /></>,
  's/dead': <><Full f={p('mist')} /><path d="M0 196H240V300H0z" fill="#9aa596" /><rect x="84" y="176" width="72" height="6" fill="#4a5a52" /><path d="M92 182V204M148 182V204M84 164H156" stroke="#4a5a52" strokeWidth="5" /><Corners x={24} y={92} w={192} h={136} /><Cross x={194} y={112} /></>,
  's/swing': <Floor><Cone x={110} y={158} a={0} l={96} /><Cone x={110} y={158} a={50} l={80} w={24} /><TopFigure x={92} y={158} k={1.2} rig body={40} aim={46} /><circle cx="206" cy="158" r="11" fill={SAND} /><Bad from={[172, 148]} to={[150, 212]} via={[176, 188]} /></Floor>,
  's/weak': <><Street /><Person x={150} y={212} h={30} /><path d="M20 240V108H62V240zM206 75H216V240H206z" fill={INK} /><path d="M26 126H56M26 142H56" stroke="#5b5f66" strokeWidth="3" /><Corners x={12} y={88} w={216} h={140} /><Cross x={206} y={108} /></>,
  's/stutter': <><Full f={p('dusk')} /><Peaks y={200} /><g opacity=".45"><g transform="translate(14 0)"><Peaks y={200} /></g><g transform="translate(28 0)"><Peaks y={200} /></g></g><path d="M40 112H84M100 112H144M160 112H200" stroke={RED} strokeWidth="5" strokeLinecap="round" /><path d="M192 102L204 112L192 122" stroke={RED} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>,
  's/overshoot': <><Full f={p('dusk')} /><Glow x={120} y={150} r={80} /><Peaks y={200} /><Corners x={60} y={104} w={92} h={100} /><Corners x={118} y={104} w={92} h={100} o={0.45} /><Bad from={[150, 222]} to={[204, 222]} /><Bad from={[176, 90]} to={[108, 90]} via={[142, 78]} /></>,
  's/falling': <><Full f={p('day')} /><path d="M40 300L96 96H144L200 300z" fill={p('tower')} />{[120, 142, 164, 186, 208].map((y, i) => <path key={y} d={`M${92 - i * 6} ${y}H${148 + i * 6}`} stroke="#ffd58a" strokeWidth="5" strokeDasharray="9 8" opacity=".6" />)}<Bad from={[28, 212]} to={[72, 100]} /><Bad from={[212, 212]} to={[168, 100]} /></>,
  's/diagonal': <><Full f={p('day')} /><Tower x={60} y={60} w={60} h={240} lit={0.25} s={3} /><Corners x={42} y={172} w={92} h={56} /><Corners x={124} y={90} w={92} h={56} o={0.6} /><Dash d="M90 166V104" /><Bad from={[100, 166]} to={[158, 122]} /></>,
  's/bend': <Floor><TopFigure x={40} y={204} rig aim={-90} /><TopFigure x={40} y={112} f={SAND} /><Dash d="M64 112H222" /><Dash d="M64 204H222" /><Bad from={[66, 200]} to={[158, 122]} via={[142, 196]} /></Floor>,
  's/gapping': <><Field x={120} /><Person x={82} y={232} h={60} /><Person x={162} y={232} h={118} /><Bad from={[92, 130]} to={[128, 112]} /><Bad from={[128, 218]} to={[100, 224]} /></>,
  's/onlyback': <><Full f={p('mist')} /><Pines y={210} h={90} f="#7d9a86" /><path d="M52 300Q50 150 98 136H142Q190 150 188 300z" fill={INK} /><circle cx="120" cy="112" r="24" fill={INK} /><Corners x={24} y={88} w={192} h={140} /><Cross x={196} y={106} /></>,
}
