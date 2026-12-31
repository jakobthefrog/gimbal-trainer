import type { ReactNode } from 'react'
import { HI, Man, W, type Pt } from './shapes'
import { Above, Behind, C1, C2, C3, EDGE, GLASS, M1, M3, Mark, Move, Mt3, OK, PowerButton, RED, Remote, Say, Shakes, Tag, Zoom, type Part } from './mt3'
import type { Axis } from '../../content/modes'

const swing = (t: string) => ({ className: 'swing', style: { transform: t } })
type Pose = { x: number; y: number; k?: number; /** Handle, in degrees clockwise. */ h?: number; /** Camera, in degrees clockwise. */ c?: number; on?: Part[]; only?: 'camera'; o?: number }

/** Handle and camera turned separately: from the side, from behind and from above. */
export const TiltPose = ({ x, y, k = 0.62, h = 0, c = 0, on, only, o }: Pose) => (
  <g transform={`translate(${x - 26 * k} ${y + 150 * k})`}><g {...swing(`rotate(${h}deg)`)}><g transform={`translate(${-x + 26 * k} ${-y - 150 * k})`}><Mt3 x={x} y={y} k={k} rot={c - h} on={on} only={only} o={o} /></g></g></g>
)
export const RollPose = ({ x, y, k = 0.62, h = 0, c = 0, on, only, o }: Pose) => (
  <g transform={`translate(${x} ${y + 100 * k})`}><g {...swing(`rotate(${h}deg)`)}><g transform={`translate(${-x} ${-y - 100 * k})`}><Behind x={x} y={y} k={k} rot={c - h} on={on} only={only} o={o} /></g></g></g>
)
export const PanPose = ({ x, y, k = 0.62, h = 0, c = 0, on, only, o }: Pose) => (
  <>
    {!only && <g transform={`translate(${x} ${y})`}><g {...swing(`rotate(${h}deg)`)}><path d={`M${-24 * k} ${104 * k}L0 ${40 * k}L${24 * k} ${104 * k}`} stroke="#e6b08e" strokeWidth={13 * k} fill="none" strokeLinecap="round" strokeLinejoin="round" /><ellipse cy={112 * k} rx={46 * k} ry={17 * k} fill={C2} stroke={EDGE} /><circle cy={110 * k} r={14 * k} fill="#6b4a35" stroke={EDGE} /></g></g>}
    <Above x={x} y={y} k={k} rot={c} on={on} only={only} o={o} />
  </>
)
export const Pose = ({ axis, ...p }: Pose & { axis: Axis }) => (axis === 'pan' ? <PanPose {...p} on={['pan-motor']} /> : axis === 'tilt' ? <TiltPose {...p} on={['tilt-motor']} /> : <RollPose {...p} on={['roll-motor']} />)

/** What the camera sees. Angles are the camera's own: pan right, tilt down and roll clockwise are plus. */
export const View = ({ x, y, w = 108, pan = 0, tilt = 0, roll = 0, size = 1, edge = W, children }: { x: number; y: number; w?: number; pan?: number; tilt?: number; roll?: number; size?: number; edge?: string; children?: ReactNode }) => (
  <>
    <svg x={x} y={y} width={w} height={w * 2 / 3} viewBox="-54 -36 108 72">
      <rect x="-54" y="-36" width="108" height="72" fill={GLASS} />
      <g {...swing(`rotate(${-roll}deg)`)}><g {...swing(`translate(${-pan * 1.7}px, ${-tilt * 1.3}px)`)}>
        <path d="M-260 14L-190 -8L-130 14L-84 -14L-40 12L-6 -4L30 12L70 -20L120 12L180 -6L260 14V20H-260z" fill="#5f86a8" />
        <rect x="-260" y="12" width="520" height="200" fill="#7fa06a" /><circle cx="34" cy="-26" r="6" fill="#fff3c4" />
        <g transform={`scale(${size})`}><Man x={0} y={26} h={44} f={C1} /></g>
      </g></g>
      {children}
    </svg>
    <rect x={x} y={y} width={w} height={w * 2 / 3} rx="3" fill="none" stroke={edge} strokeWidth="3" />
  </>
)

/** The handle is level and points at the subject. Only pan turns, so the picture spins (manual p. 49). */
export const Horizontal = ({ x, y, k = 0.7, on = ['pan-motor'] }: { x: number; y: number; k?: number; on?: Part[] }) => <g transform={`rotate(90 ${x} ${y})`}><Mt3 x={x} y={y} k={k} rot={-90} on={on} /></g>

const Txt = ({ x, y, s, t, f = W }: { x: number; y: number; s: number; t: string; f?: string }) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="800" fill={f}>{t}</text>
const Presses = ({ x, y, n }: { x: number; y: number; n: string }) => <><circle cx={x} cy={y} r="19" fill={HI} stroke={EDGE} /><Txt x={x} y={y + 7} s={19} t={n} f={EDGE} /></>
const MButton = () => <><rect x="4" y="18" width="32" height="15" rx="7.5" fill={HI} stroke={EDGE} /><Txt x={20} y={29.5} s={11} t="M" f={EDGE} /></>
const Pick = ({ t, n, says }: { t: string; n: string; says: string }) => (
  <><Remote x={96} y={112} k={1.2}><Txt x={0} y={-18} s={26} t={t} /><MButton /></Remote><path d="M144 143H186" stroke={W} strokeWidth="2" strokeDasharray="4 4" /><Presses x={208} y={143} n={n} /><Say x={234} y={90} t={says} /></>
)
const Finger = ({ n, hold, says, out }: { n?: string; hold?: boolean; says: string[]; out?: boolean }) => (
  <><Mt3 x={101} y={-72} k={1.6} on={['trigger']} />{out ? <Move from={[104, 112]} to={[146, 112]} /> : <Move from={[146, 112]} to={[108, 112]} />}
    {n && <Presses x={176} y={112} n={n} />}{hold && <><circle cx={n ? 232 : 184} cy="112" r="19" fill="none" stroke={HI} strokeWidth="5" /><circle cx={n ? 232 : 184} cy="112" r="9" fill={HI} /></>}
    {n && hold && <Say x={204} y={117} t="+" />}{says.map((s, i) => <Say key={s} x={160} y={164 + i * 19} t={s} a="start" />)}</>
)
const Waves = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y - 9}q7 9 0 18M${x + 10} ${y - 17}q13 17 0 34M${x + 20} ${y - 25}q19 25 0 50`} stroke={HI} strokeWidth="4" fill="none" strokeLinecap="round" />
const Box = ({ c }: { c: string }) => <path d="M-15 -14V-20H-9M9 -20H15V-14M15 22V28H9M-9 28H-15V22" stroke={c} strokeWidth="3" fill="none" />
const Feed = ({ c, pan = 0 }: { c?: string; pan?: number }) => <><View x={-35} y={-52} w={70} pan={pan}>{c && <Box c={c} />}</View></>
const Lamps = () => <><rect x="-20" y="-32" width="40" height="64" rx="6" fill={C2} stroke={EDGE} />{['#3b9dff', OK, OK].map((c, i) => <circle key={i} cx="0" cy={-20 + i * 20} r={i === 2 ? 7.5 : 5} fill={c} stroke={i === 2 ? HI : EDGE} strokeWidth={i === 2 ? 3 : 1} />)}</>
const AiSwitch = () => <><rect x="-26" y="-34" width="52" height="68" rx="8" fill={M1} stroke={EDGE} strokeWidth="1.8" /><rect x="-10" y="-17" width="20" height="34" rx="10" fill={M3} stroke={EDGE} strokeWidth="1.8" /><circle cy="-7" r="9" fill={HI} stroke={EDGE} strokeWidth="1.8" /><Txt x={0} y={-22} s={9} t="ON" f={EDGE} /><Txt x={0} y={28} s={9} t="OFF" f={EDGE} /></>
const Rings = ({ x, y, on, t }: { x: number; y: number; on: Axis[]; t: string }) => (
  <g transform={`translate(${x} ${y})`} fill="none" strokeWidth="4.5"><circle r="21" stroke={on.includes('roll') ? HI : M3} /><ellipse rx="8" ry="21" stroke={on.includes('tilt') ? HI : M3} /><ellipse rx="21" ry="8" stroke={on.includes('pan') ? HI : M3} /><g stroke="none"><Say x={0} y={42} t={t} /></g></g>
)
const Rows = ({ x, y, on }: { x: number; y: number; on: Axis[] }) => <>{(['pan', 'tilt', 'roll'] as const).map((a, i) => { const f = on.includes(a); return <g key={a} transform={`translate(${x} ${y + i * 23})`}><text x="-31" y="4" fontSize="11" fontWeight="700" fill={W}>{a[0].toUpperCase() + a.slice(1)}</text><rect x="2" y="-7" width="28" height="14" rx="7" fill={f ? HI : C3} /><circle cx={f ? 23 : 9} r="5" fill={W} /></g> })}</>
const Runner = ({ x, y, o = 1 }: { x: number; y: number; o?: number }) => <g transform={`translate(${x} ${y})`} opacity={o} stroke={C1} strokeLinecap="round" fill="none"><circle cx="5" cy="-48" r="7" fill={C1} stroke="none" /><path d="M2 -38L-3 -20" strokeWidth="9" /><path d="M-3 -20L10 -13L6 0M-3 -20L-10 -8L-22 -9M2 -36L14 -27M1 -36L-11 -28" strokeWidth="6" /></g>
const pair = (a: Pt, b: Pt, c: Pt, d: Pt) => <><Move from={a} to={b} /><Move from={c} to={d} /></>

/** Pictures for section B on the same 320 x 220 canvas as the setup lessons. */
export const modeArt: Record<string, ReactNode> = {
  // Shared by several lessons
  'm/pick-pf': <Pick t="PF" n="1x" says="Next mode" />, 'm/pick-ptf': <Pick t="PTF" n="1x" says="Next mode" />, 'm/pick-pov': <Pick t="POV" n="1x" says="Next mode" />,
  'm/pick-cust': <Pick t="CUST" n="1x" says="Next mode" />, 'm/pick-icp': <Pick t="ICP" n="3x" says="Quick presses" />,
  'm/recentre': <Finger n="2x" says={['Camera to centre']} />, 'm/release': <Finger out says={['Let go']} />,
  'm/lock-hold': <Finger n="1x" hold says={['Tap, then hold']} />, 'm/sport-hold': <Finger hold says={['Hold, no tap first']} />,
  'm/jerk': <><PanPose x={98} y={92} o={0.28} only="camera" /><PanPose x={98} y={92} h={38} c={12} on={['pan-motor']} /><Move s={RED} from={[44, 184]} to={[24, 128]} via={[22, 160]} /><View x={200} y={74} w={98} pan={12} /><Shakes l={190} r={308} y={107} /></>,

  // The remote
  'm/remote-result': <><Behind x={88} y={136} k={0.8} bare /><Waves x={154} y={112} /><Remote x={248} y={112} k={0.96}><Feed /></Remote></>,
  'm/remote-on': <><Behind x={222} y={102} k={1.05} on={['remote']} /><Zoom x={68} y={96} r={44} t="Hold 3 seconds"><PowerButton /></Zoom></>,
  'm/remote-off': <><Behind x={104} y={92} bare /><Remote x={238} y={128} k={0.62} /><Move from={[134, 158]} to={[194, 158]} /></>,
  'm/remote-solo': <><Behind x={92} y={92} bare /><Zoom x={184} y={62} r={40} to={[96, 150]}><Lamps /></Zoom><Say x={182} y={124} t="Green: paired" /><Remote x={278} y={136} k={0.6} /></>,
  'm/remote-stick': <><Remote x={178} y={50} k={1.7}><circle cx="-17" cy="46" r="17" fill={HI} stroke={EDGE} /><circle cx="-17" cy="46" r="8" fill={C2} /></Remote><Move from={[149, 96]} to={[149, 66]} /><Move from={[149, 162]} to={[149, 194]} /><Move from={[116, 128]} to={[80, 128]} /><Move from={[182, 128]} to={[216, 128]} /><Say x={48} y={133} t="Pan" /><Say x={184} y={194} t="Tilt" a="start" /></>,
  'm/remote-back': <><Behind x={104} y={92} bare /><Remote x={238} y={128} k={0.62} /><Move from={[196, 158]} to={[138, 158]} /><g transform="translate(276 44)"><rect x="-20" y="-11" width="36" height="22" rx="4" fill="none" stroke={W} strokeWidth="3" /><rect x="17" y="-5" width="4" height="10" fill={W} /><path d="M1 -8L-7 2H-1L-4 9L5 -2H-1z" fill={HI} /></g></>,
  'm/remote-pair': <><Behind x={78} y={52} k={1.15} on={['roller']} bare /><Presses x={34} y={164} n="5x" /><Remote x={214} y={112} k={1}><rect x="44" y="-38" width="8" height="24" rx="3" fill={HI} stroke={EDGE} /></Remote><Presses x={292} y={86} n="5x" /></>,
  'm/remote-offset': <><Remote x={84} y={128} k={1.1}><Feed pan={-9} /></Remote><View x={184} y={64} w={118} /><Say x={243} y={164} t="R5" /></>,

  // Pan Follow
  'm/pf-result': <><PanPose x={92} y={122} k={0.5} h={18} c={18} on={['pan-motor']} /><Move from={[56, 62]} to={[142, 66]} via={[98, 34]} /><View x={190} y={74} pan={8} /></>,
  'm/pf-turn': <><PanPose x={98} y={96} o={0.28} only="camera" /><PanPose x={98} y={96} h={24} c={24} on={['pan-motor']} /><Move from={[58, 22]} to={[150, 30]} via={[104, 0]} /><View x={192} y={66} pan={16} /><Say x={246} y={160} t="Swings with you" /></>,
  'm/pf-still': <><TiltPose x={104} y={70} h={-14} o={0.25} /><TiltPose x={104} y={70} h={14} />{pair([46, 178], [22, 166], [120, 178], [146, 166])}<View x={196} y={58} /><Say x={250} y={152} t="Stays level" /></>,
  'm/pf-settle': <><PanPose x={98} y={92} h={24} c={12} on={['pan-motor']} /><Move from={[86, 16]} to={[136, 24]} via={[114, 8]} /><View x={196} y={62} pan={7} /><Say x={250} y={158} t="Then it catches up" /></>,
  'm/pf-lookup': <><TiltPose x={100} y={70} h={-20} /><View x={192} y={54} /><Mark x={246} y={156} ok={false} /></>,

  // Pan and Tilt Follow
  'm/ptf-result': <><TiltPose x={100} y={78} k={0.56} h={-16} c={-16} on={['tilt-motor']} /><Move from={[158, 92]} to={[152, 44]} via={[168, 66]} /><View x={194} y={72} tilt={-10} pan={6} /></>,
  'm/ptf-up': <><TiltPose x={104} y={72} o={0.25} only="camera" /><TiltPose x={104} y={72} h={-20} c={-20} on={['tilt-motor']} /><Move from={[72, 178]} to={[116, 170]} /><Move from={[164, 84]} to={[154, 32]} via={[174, 54]} /><View x={196} y={66} tilt={-15} /><Say x={250} y={160} t="Looks up" /></>,
  'm/ptf-down': <><TiltPose x={104} y={72} o={0.25} only="camera" /><TiltPose x={104} y={72} h={18} c={18} on={['tilt-motor']} /><Move from={[116, 178]} to={[70, 172]} /><Move from={[184, 50]} to={[178, 104]} via={[194, 78]} /><View x={204} y={96} w={104} tilt={15} /><Say x={256} y={188} t="Looks down" /></>,
  'm/ptf-diag': <><View x={22} y={112} w={112} pan={-12} tilt={8} /><View x={186} y={26} w={112} pan={8} tilt={-10} /><Move from={[134, 104]} to={[178, 74]} /></>,
  'm/ptf-nod': <><View x={98} y={58} w={124} tilt={8} /><Move s={RED} from={[70, 96]} to={[70, 56]} /><Move s={RED} from={[250, 100]} to={[250, 142]} /></>,

  // POV
  'm/pov-result': <><RollPose x={84} y={118} k={0.62} h={16} c={16} on={['roll-motor', 'tilt-motor', 'pan-motor']} /><View x={186} y={74} w={116} roll={16} /></>,
  'm/pov-roll': <><RollPose x={92} y={112} o={0.25} only="camera" /><RollPose x={92} y={112} h={20} c={20} on={['roll-motor']} /><Move from={[52, 26]} to={[146, 40]} via={[108, 8]} /><View x={196} y={66} roll={20} /><Say x={250} y={160} t="Leans with you" /></>,
  'm/pov-level': <><RollPose x={92} y={112} h={20} c={20} o={0.25} /><RollPose x={92} y={112} on={['roll-motor']} /><Move from={[150, 38]} to={[100, 22]} via={[130, 20]} /><View x={196} y={66} /><Say x={250} y={160} t="Level again" /></>,
  'm/pov-crooked': <><View x={90} y={50} w={150} roll={9} edge={RED} /><path d="M78 112H252" stroke={W} strokeWidth="2.5" strokeDasharray="7 6" /></>,
  'm/pov-calm': <><View x={26} y={70} w={122} roll={10} tilt={5} pan={6} /><Mark x={87} y={174} ok={false} /><View x={174} y={70} w={122} /><Mark x={235} y={174} ok /></>,

  // Custom and All Lock
  'm/lock-result': <><TiltPose x={92} y={82} k={0.55} h={18} /><TiltPose x={92} y={82} k={0.55} h={-18} o={0.25} /><View x={186} y={74} w={116} /></>,
  'm/lock-move': <><PanPose x={98} y={96} h={-30} /><Move from={[134, 184]} to={[172, 146]} via={[162, 176]} /><View x={196} y={62} /><Say x={250} y={156} t="Frame stays put" /></>,
  'm/cust-axes': <><Remote x={88} y={116} k={1.2}><Rows x={0} y={-50} on={['tilt']} /></Remote><Rings x={194} y={52} on={['tilt']} t="Tilt" /><Rings x={268} y={52} on={['roll']} t="Roll" /><Rings x={194} y={138} on={['pan', 'roll']} t="Pan + roll" /><Rings x={278} y={138} on={[]} t="All Lock" /></>,
  'm/tap-first': <><Presses x={74} y={72} n="1x" /><Say x={104} y={77} t="+" /><circle cx="138" cy="72" r="19" fill="none" stroke={HI} strokeWidth="5" /><circle cx="138" cy="72" r="9" fill={HI} /><Txt x={234} y={79} s={20} t="All Lock" /><circle cx="138" cy="144" r="19" fill="none" stroke={HI} strokeWidth="5" /><circle cx="138" cy="144" r="9" fill={HI} /><Txt x={234} y={151} s={20} t="Sport" /></>,
  'm/lock-word': <><Mt3 x={96} y={92} k={0.7} open={['tilt', 'pan']} on={['tilt-lock', 'pan-lock']} /><Say x={210} y={62} t="Motor locks: open" /><Remote x={232} y={136} k={0.62}><Txt x={0} y={-18} s={24} t="CUST" /></Remote></>,

  // Sport
  'm/sport-result': <><path d="M20 78H64M12 104H54M24 130H60" stroke={HI} strokeWidth="6" strokeLinecap="round" /><g transform="translate(108 150) scale(1.5)"><Runner x={0} y={0} /></g><PanPose x={236} y={104} k={0.56} h={-24} c={-24} on={['pan-motor']} /></>,
  'm/sport-fast': <><Runner x={50} y={84} o={0.3} /><Runner x={236} y={84} /><Move from={[78, 58]} to={[206, 58]} /><PanPose x={146} y={166} k={0.46} h={30} c={30} on={['pan-motor']} /><Move from={[106, 106]} to={[202, 116]} via={[158, 70]} /></>,
  'm/sport-shaky': <><View x={98} y={62} w={124} pan={5} tilt={3} roll={5} /><Shakes l={76} r={244} y={104} /></>,

  // Inception
  'm/icp-result': <><Horizontal x={128} y={122} k={0.6} /><View x={200} y={72} w={104} roll={50} /></>,
  'm/icp-hold': <><Horizontal x={202} y={122} k={0.86} on={['handle']} /><Move from={[256, 122]} to={[306, 122]} /><Say x={92} y={176} t="Handle level," /><Say x={92} y={194} t="aimed at the subject" /></>,
  'm/icp-spin': <><Horizontal x={122} y={126} k={0.6} /><Move from={[78, 176]} to={[76, 78]} via={[36, 126]} /><View x={194} y={64} w={112} roll={110} /><Move from={[216, 50]} to={[284, 50]} via={[250, 24]} /></>,
  'm/icp-centre': <><View x={72} y={34} w={176} roll={35} /><path d="M148 93H172M160 81V105" stroke={HI} strokeWidth="4" /><Say x={160} y={184} t="Subject on the centre" /></>,
  'm/icp-off': <><View x={92} y={54} w={136} roll={60} pan={-16} edge={RED} /><path d="M148 99H172M160 87V111" stroke={W} strokeWidth="3" /></>,
  'm/press-slow': <>{[78, 160, 242].map((x) => <Presses key={x} x={x} y={92} n="M" />)}<Say x={160} y={140} t="Too slow: next, next, next" /><path d="M104 92H134M186 92H216" stroke={RED} strokeWidth="4" strokeDasharray="5 6" /></>,

  // AI tracking
  'm/ai-result': <><Remote x={88} y={122} k={1.02}><Feed c={OK} /></Remote><View x={186} y={72} w={116}><Box c={OK} /></View></>,
  'm/ai-switch': <><Behind x={206} y={136} /><rect x={263} y={49} width="6" height="9" rx="2" fill={HI} stroke={EDGE} /><Zoom x={64} y={96} r={46} to={[264, 53]} t="Slide up"><AiSwitch /></Zoom></>,
  'm/ai-swipe': <><Remote x={98} y={116} k={1.2}><Feed /></Remote><Move from={[70, 122]} to={[132, 122]} /><Tag x={184} y={126} t="Swipe right" to={[138, 121]} /><Tag x={184} y={84} t="Live picture" to={[132, 80]} /></>,
  'm/ai-tap': <><Remote x={98} y={116} k={1.2}><Feed c={OK} /></Remote><Presses x={210} y={74} n="2x" /><Say x={238} y={79} t="on them" a="start" /><rect x="196" y="122" width="28" height="28" fill="none" stroke={OK} strokeWidth="4" /><Say x={238} y={141} t="Tracking" a="start" /></>,
  'm/ai-move': <><Man x={214} y={92} h={62} f={C1} o={0.3} /><Man x={268} y={92} h={62} f={C1} /><Move from={[226, 108]} to={[262, 108]} /><PanPose x={112} y={122} k={0.6} c={34} on={['pan-motor']} /><Move from={[96, 40]} to={[176, 66]} via={[146, 40]} /></>,
  'm/ai-stop': <><Remote x={98} y={116} k={1.2}><Feed /></Remote><Presses x={210} y={100} n="3x" /><Say x={238} y={105} t="anywhere" a="start" /><Say x={248} y={146} t="Green frame gone" /></>,
  'm/ai-lost': <><rect width="320" height="220" fill="#fff3c4" opacity=".35" /><circle cx="236" cy="66" r="30" fill="#fff3c4" /><Man x={222} y={176} h={96} f={C1} /><path d="M184 98V82H200M246 82H262V98M262 160V176H246M200 176H184V160" stroke={RED} strokeWidth="5" fill="none" /><Behind x={74} y={134} k={0.62} /></>,

  // Choosing a mode
  'm/choice-result': <>{([['PF', 0, 0, 0], ['PTF', 0, -14, 0], ['POV', 0, 0, 18], ['L', 0, 0, 0]] as const).map(([t, p, i, r], n) => <g key={t}><View x={22 + (n % 2) * 146} y={46 + Math.floor(n / 2) * 70} w={86} pan={n === 0 ? 14 : p} tilt={i} roll={r} /><Say x={134 + (n % 2) * 146} y={80 + Math.floor(n / 2) * 70} t={t} /></g>)}</>,
  'm/choice-default': <><View x={26} y={52} w={150} pan={12} /><Move from={[60, 172]} to={[142, 172]} /><Txt x={248} y={116} s={40} t="PF" /></>,
  'm/choice-tilt': <><View x={26} y={52} w={150} tilt={-14} /><Move from={[194, 134]} to={[194, 70]} /><Txt x={258} y={116} s={36} t="PTF" /></>,
  'm/choice-roll': <><View x={26} y={52} w={150} roll={20} /><Move from={[60, 40]} to={[146, 42]} via={[104, 14]} /><Txt x={252} y={116} s={36} t="POV" /></>,
  'm/choice-lock': <><View x={26} y={52} w={150} /><Mark x={101} y={180} ok /><Txt x={248} y={104} s={26} t="All Lock" /><Say x={248} y={132} t="Tap, then hold" /></>,
  'm/choice-special': <><Runner x={72} y={104} /><Move from={[96, 76]} to={[136, 76]} /><Txt x={234} y={84} s={26} t="Sport" /><View x={34} y={126} w={100} roll={60} /><Txt x={234} y={168} s={24} t="Inception" /></>,
  'm/choice-switch': <><View x={24} y={64} w={116} pan={10} /><View x={180} y={64} w={116} tilt={-12} edge={RED} /><path d="M151 50L169 80L151 110L169 146" stroke={RED} strokeWidth="5" fill="none" /></>,
  'm/choice-wrong': <><TiltPose x={92} y={78} h={-20} k={0.58} /><Txt x={236} y={78} s={30} t="PF" /><Mark x={236} y={116} ok={false} /><Say x={236} y={160} t="Lens will not rise" /></>,
}
