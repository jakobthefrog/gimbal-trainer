import type { ReactNode } from 'react'
import { Arr, B, Dot, Fill, Frame, Gimbal, HI, INK, L, Line, Lock, Man, R, W } from './shapes'

const RED = '#ff8a70'
const OK = '#5cf08f'

/** Camera from the side, lens to the right. Larger and more detailed than Cam. */
const BigCam = ({ x, y, k = 1, rot = 0, zoom = 0, o = 1 }: { x: number; y: number; k?: number; rot?: number; zoom?: number; o?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={o}>
    <rect x="-20" y="-14" width="28" height="28" rx="4" fill={INK} /><rect x="-13" y="-19" width="13" height="7" rx="2" fill={INK} />
    <rect x="8" y="-10" width={20 + zoom} height="20" rx="2" fill={INK} /><rect x={24 + zoom} y="-10" width="4" height="20" fill={L} />
  </g>
)
/** The gimbal from the side: camera on the tilt motor. */
const Side = ({ rot = 0, on = false, shift = 0, zoom = 0 }: { rot?: number; on?: boolean; shift?: number; zoom?: number }) => (
  <><R x={50} y={76} w={12} h={30} f={INK} r={3} /><Line s={L} w={5} d="M56 76V71H80V62L58 45" />
    <g transform={`rotate(${rot} 58 45)`}><BigCam x={58 + shift} y={45} zoom={zoom} /></g><Dot x={58} y={45} r={7} f={on ? HI : W} /></>
)
/** From above, lens away from you. */
const Top = ({ rot = 0, o = 1, x = 60 }: { rot?: number; o?: number; x?: number }) => (
  <g transform={`rotate(${rot} ${x} 62)`} opacity={o}><Line s={L} w={5} d={`M${x} 74H${x + 30}V56`} /><R x={x - 21} y={46} w={42} h={20} f={INK} r={4} /><R x={x - 10} y={20} w={20} h={28} f={INK} r={2} /><R x={x - 10} y={20} w={20} h={4} f={L} /></g>
)
const Tick = ({ x, y }: { x: number; y: number }) => <><Dot x={x} y={y} r={13} f={W} /><Line s="#08735a" w={4.5} d={`M${x - 6} ${y}L${x - 1} ${y + 5}L${x + 7} ${y - 5}`} /></>
const Cross = ({ x, y }: { x: number; y: number }) => <Line s={RED} w={6} d={`M${x - 8} ${y - 8}L${x + 8} ${y + 8}M${x + 8} ${y - 8}L${x - 8} ${y + 8}`} />
const Locks = ({ open, n = 3 }: { open: boolean; n?: 2 | 3 }) => <>{(n === 3 ? [26, 60, 94] : [40, 80]).map((x) => <Lock key={x} x={x} y={46} open={open} />)}</>
const Phone = ({ x = 60, y = 50, rot = 0, k = 1 }: { x?: number; y?: number; rot?: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}><rect x="-20" y="-37" width="40" height="74" rx="6" fill={INK} /><rect x="-16" y="-31" width="32" height="62" rx="2" fill={L} /></g>
)
/** An arm that slides in its clamp, with the lever that frees it. */
const Slide = ({ open, y = 58 }: { open: boolean; y?: number }) => (
  <><R x={8} y={y} w={104} h={11} f={L} r={3} /><R x={42} y={y - 8} w={36} h={27} f={INK} r={5} /><Line s={W} w={7} d={open ? `M60 ${y + 5}L82 ${y - 22}` : `M60 ${y + 5}H88`} /><Dot x={60} y={y + 5} r={6} f={W} /></>
)
const Power = ({ x, y, r = 22 }: { x: number; y: number; r?: number }) => <><Dot x={x} y={y} r={r} f={INK} /><Line s={W} w={4} d={`M${x} ${y - r * 0.6}V${y - 2}M${x - r * 0.36} ${y - r * 0.34}A${r * 0.5} ${r * 0.5} 0 1 0 ${x + r * 0.36} ${y - r * 0.34}`} /></>
const Bars = ({ c }: { c: [string, string, string] }) => <><R x={24} y={14} w={72} h={72} f={INK} r={9} />{c.map((f, i) => <R key={i} x={34} y={26 + i * 18} w={52} h={10} f={f} r={5} />)}</>
const Shakes = ({ s = RED }: { s?: string }) => <Line s={s} w={3.5} d="M14 24Q8 32 14 40T14 56M106 24Q112 32 106 40T106 56" />
const Legs = () => <Line s={INK} w={6} d="M60 72L24 92M60 72L96 92M60 72V94" />
const Badge = ({ x, y, t }: { x: number; y: number; t: string }) => <><Dot x={x} y={y} r={11} f={W} /><text x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>{t}</text></>
/** Marks without numbers: the real scale is not known yet. */
const Ruler = ({ y }: { y: number }) => <><R x={8} y={y} w={104} h={24} f={W} r={3} />{Array.from({ length: 13 }, (_, i) => <R key={i} x={14 + i * 7.6} y={y} w={1.8} h={i % 4 ? 8 : 14} f={INK} />)}</>

export const basicsArt: Record<string, ReactNode> = {
  // Reasons
  'b/phone-lesson': <><Phone /><Man x={60} y={76} h={36} /><Line s={B} w={4} d="M50 24H70" /></>,
  'b/manual': <><Fill f={W} d="M60 26Q38 14 14 22V80Q38 72 60 84z" /><Fill f={L} d="M60 26Q82 14 106 22V80Q82 72 60 84z" /><Line s={B} w={3} d="M24 36Q38 33 50 38M24 48Q38 45 50 50M24 60Q38 57 50 62M70 38Q82 33 96 36M70 50Q82 45 96 48" /></>,
  'b/search': <><Gimbal x={48} y={36} k={0.9} /><circle cx="76" cy="54" r="20" fill={W} fillOpacity=".25" stroke={W} strokeWidth="5" /><Line s={W} w={8} d="M91 69L106 85" /></>,
  'b/order': <>{([[24, 34, '1'], [60, 50, '2'], [96, 66, '3']] as [number, number, string][]).map(([x, y, t]) => <g key={t}><Dot x={x} y={y} r={15} f={INK} /><text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={W}>{t}</text></g>)}<Arr from={[32, 16]} to={[60, 28]} via={[52, 16]} /><Arr from={[70, 32]} to={[98, 44]} via={[90, 32]} /></>,
  'b/horizon': <><g transform="rotate(-14 60 50)"><R x={-20} y={52} w={160} h={90} /><Line s={L} w={3} d="M-20 52H140" /></g><Dot x={84} y={26} r={8} f={L} /><Frame x={16} y={16} w={88} h={68} /></>,
  'b/power': <><Power x={60} y={50} r={32} /></>,
  'b/bag': <><Line s={INK} w={6} d="M42 34V26Q42 16 52 16H68Q78 16 78 26V34" /><R x={18} y={32} w={84} h={54} f={INK} r={9} /><R x={18} y={52} w={84} h={5} f={B} /><R x={53} y={48} w={14} h={14} f={W} r={3} /></>,
  'b/shelf': <><R x={10} y={78} w={100} h={7} f={L} r={2} /><R x={22} y={28} w={13} h={50} f={INK} r={4} /><Dot x={43} y={42} r={9} f={W} /><Dot x={43} y={62} r={9} f={W} /><Line w={5} d="M43 42V62" /><R x={66} y={44} w={36} h={34} f={B} r={3} /></>,
  'b/lens-change': <><BigCam x={38} y={50} k={1.1} /><R x={88} y={36} w={14} h={28} f={INK} r={2} /><R x={102} y={36} w={5} h={28} f={L} /><Arr from={[82, 22]} to={[66, 32]} via={[70, 22]} /></>,
  'b/battery': <><R x={24} y={30} w={46} h={44} f={INK} r={6} /><Dot x={47} y={52} r={13} f={L} /><Dot x={47} y={52} r={6} f={INK} /><R x={86} y={36} w={18} h={32} f={W} r={3} /><R x={91} y={31} w={8} h={6} f={W} /><Fill f={HI} d="M97 40L89 53H95L93 64L101 50H95z" /><R x={22} y={78} w={50} h={6} f={L} r={2} /></>,
  'b/vertical': <><Gimbal load="none" x={54} y={40} /><g transform="translate(56 30)"><rect x="-15" y="-24" width="30" height="46" rx="4" fill={INK} /><rect x="-9" y="-17" width="18" height="26" rx="2" fill={B} /></g><Arr from={[24, 50]} to={[36, 14]} via={[18, 26]} /></>,
  'b/drift': <><Frame x={14} y={20} w={92} h={60} /><Man x={52} y={78} h={42} o={0.25} /><Man x={84} y={78} h={42} /><Arr s={RED} from={[46, 28]} to={[80, 28]} w={3.5} /></>,
  // Parts
  'b/handle': <><R x={46} y={8} w={30} h={76} f={INK} r={7} /><Dot x={61} y={22} r={7} f={W} /><R x={76} y={34} w={7} h={17} f={HI} r={3} /><R x={38} y={16} w={9} h={18} f={HI} r={3} />{[56, 63, 70].map((y) => <R key={y} x={52} y={y} w={18} h={2.5} f={B} />)}<Line s={L} w={5} d="M61 86L32 96M61 86L90 96" /></>,
  'b/pan': <Gimbal on="p" />, 'b/roll': <Gimbal on="r" />, 'b/tilt': <Gimbal on="t" />,
  'b/base': <><R x={20} y={30} w={76} h={9} f={W} r={2} /><R x={14} y={42} w={88} h={12} f={INK} r={3} /><Dot x={104} y={48} r={9} f={HI} /><Line s={HI} w={6} d="M34 60L52 66" /><Line s={HI} w={6} d="M64 60L82 66" /><R x={10} y={54} w={12} h={34} f={INK} r={3} /><Dot x={16} y={74} r={8} f={HI} /></>,
  'b/lock-lever': <><Lock x={32} y={46} /><Slide open y={70} /></>,
  'b/two-knobs': <><Dot x={34} y={48} r={17} f={INK} /><Line s={W} w={4} d="M34 38V58M24 48H44" /><Dot x={86} y={48} r={12} f={W} /><Arr from={[74, 72]} to={[102, 72]} /><Line s={L} w={4} d="M24 76H44" /></>,
  // Axes
  'b/tilt-move': <><BigCam x={50} y={50} k={1.1} rot={-28} o={0.35} /><BigCam x={50} y={50} k={1.1} rot={14} /><Arr from={[98, 36]} to={[96, 74]} via={[108, 56]} /></>,
  'b/roll-move': <><Gimbal rot={16} x={62} y={42} k={0.95} /><Arr from={[24, 20]} to={[84, 14]} via={[54, 2]} /></>,
  'b/pan-move': <><Top rot={-26} o={0.35} /><Top rot={14} /><Arr from={[34, 16]} to={[88, 18]} via={[60, 0]} /></>,
  'b/tilt-pan': <><R x={0} y={0} w={60} h={100} /><Arr from={[30, 50]} to={[30, 18]} /><Arr from={[30, 50]} to={[30, 82]} /><Arr from={[90, 50]} to={[70, 50]} /><Arr from={[90, 50]} to={[112, 50]} /></>,
  'b/drop': <><g opacity=".3"><Side /></g><Side rot={42} /><Arr s={RED} from={[104, 34]} to={[98, 76]} via={[112, 58]} /></>,
  // Locks and levers
  'b/three-closed': <Locks open={false} />, 'b/three-open': <Locks open />, 'b/two-open': <Locks open n={2} />, 'b/two-closed': <Locks open={false} n={2} />,
  'b/lock-open': <><Lock x={30} y={46} open /><Gimbal x={82} y={42} k={0.62} rot={14} on="r" /><Arr from={[60, 24]} to={[104, 20]} via={[84, 8]} w={3.5} /></>,
  'b/roll-lever': <><Slide open y={62} /><Arr from={[54, 26]} to={[22, 26]} /><Arr from={[66, 26]} to={[98, 26]} /><Badge x={18} y={86} t="R" /></>,
  'b/pan-lever': <><Slide open y={62} /><Arr from={[54, 26]} to={[22, 26]} /><Arr from={[66, 26]} to={[98, 26]} /><Badge x={18} y={86} t="P" /></>,
  'b/locked-power': <><Power x={36} y={50} r={24} /><Lock x={90} y={46} /><Cross x={90} y={80} /></>,
  'b/arm-slip': <><Slide open y={56} /><Arr s={RED} from={[24, 32]} to={[4, 32]} /><Line s={RED} w={3} d="M96 30H112M100 38H112" /></>,
  'b/stuck': <><Slide open={false} y={54} /><Arr s={RED} from={[14, 32]} to={[36, 32]} /><Line s={RED} w={5} d="M44 20V42" /></>,
  // Folding and unfolding
  'b/tripod': <><R x={53} y={10} w={14} h={62} f={INK} r={4} /><Legs /><Arr from={[42, 66]} to={[16, 78]} /><Arr from={[78, 66]} to={[104, 78]} /></>,
  'b/unfold': <><R x={53} y={56} w={14} h={44} f={INK} r={4} /><g opacity=".35"><Line w={7} d="M60 52L20 30M60 52L100 30" /></g><Line w={7} d="M60 52H94V14" /><Dot x={94} y={22} r={9} f={W} /><Arr from={[106, 40]} to={[104, 8]} via={[118, 22]} w={3.5} /><Arr from={[18, 22]} to={[40, 44]} via={[22, 40]} w={3.5} /></>,
  'b/base-in': <><Line w={9} d="M24 88H92V28" /><Dot x={92} y={34} r={10} f={W} /><R x={22} y={48} w={60} h={11} f={INK} r={3} /><Dot x={76} y={53} r={6} f={HI} /><Arr from={[48, 14]} to={[48, 40]} /></>,
  'b/base-loose': <><Line w={9} d="M24 88H92V28" /><Dot x={92} y={34} r={10} f={W} /><g transform="rotate(-14 80 54)"><R x={18} y={48} w={62} h={11} f={INK} r={3} /></g><Arr s={RED} from={[14, 56]} to={[14, 82]} /><Arr s={RED} from={[14, 56]} to={[14, 36]} /></>,
  // Mounting the R5
  'b/plates': <><R x={26} y={28} w={68} h={11} f={W} r={2} /><R x={88} y={14} w={6} h={16} f={W} r={1} /><R x={18} y={68} w={84} h={13} f={INK} r={3} /><Dot x={104} y={75} r={7} f={HI} /><Arr from={[60, 62]} to={[60, 45]} /></>,
  'b/plate-on': <><BigCam x={56} y={32} k={1.1} /><R x={28} y={62} w={46} h={8} f={W} r={2} /><R x={68} y={50} w={6} h={14} f={W} r={1} /><Arr from={[50, 92]} to={[50, 76]} /></>,
  'b/join': <><R x={14} y={60} w={92} h={14} f={INK} r={3} /><R x={2} y={46} w={58} h={11} f={W} r={2} /><Arr from={[42, 28]} to={[88, 28]} /><Dot x={106} y={67} r={8} f={HI} /></>,
  'b/width': <><Line w={9} d="M98 92V28" /><R x={48} y={52} w={50} h={12} f={INK} r={3} /><R x={14} y={54} w={40} h={8} f={W} r={2} /><Arr from={[48, 34]} to={[14, 34]} /><Line s={HI} w={6} d="M64 72L80 80" /></>,
  'b/onto': <><Line w={9} d="M30 90H98V22" /><R x={48} y={68} w={48} h={9} f={W} r={2} /><BigCam x={34} y={44} k={0.95} /><R x={12} y={59} w={40} h={6} f={W} r={1} /><Arr from={[50, 16]} to={[80, 16]} /></>,
  'b/twist': <><R x={24} y={70} w={66} h={9} f={W} r={2} /><BigCam x={54} y={46} k={1.15} rot={-12} /><Arr s={RED} from={[92, 60]} to={[90, 22]} via={[106, 40]} /></>,
  // Balancing tilt
  'b/lens-up': <><Side rot={-90} on /><Arr from={[84, 34]} to={[82, 8]} via={[92, 20]} /></>,
  'b/slide-base': <><Side rot={-90} /><Arr from={[34, 90]} to={[8, 90]} /><Arr from={[84, 90]} to={[110, 90]} /></>,
  'b/lens-forward': <><g opacity=".35"><Side rot={16} /></g><Side on /><Arr from={[98, 34]} to={[98, 12]} w={3.5} /><Arr from={[98, 58]} to={[98, 80]} w={3.5} /></>,
  'b/fine-knob': <><Dot x={34} y={52} r={19} f={INK} />{[0, 45, 90, 135].map((a) => <g key={a} transform={`rotate(${a} 34 52)`}><Line s={L} w={2.5} d="M34 36V42M34 62V68" /></g>)}<Arr from={[12, 40]} to={[56, 40]} via={[34, 8]} /><BigCam x={86} y={54} k={0.72} /><Arr from={[86, 80]} to={[66, 80]} w={3.5} /><Arr from={[86, 80]} to={[108, 80]} w={3.5} /></>,
  'b/tilt-done': <><Side /><Lock x={102} y={62} /></>,
  'b/half-done': <><g transform="translate(-8 22) scale(.7)"><Side /></g><g transform="translate(48 22) scale(.7)"><Side rot={-52} /></g><Cross x={104} y={30} /></>,
  'b/zoomed': <><BigCam x={36} y={44} zoom={26} /><Arr s={RED} from={[64, 74]} to={[100, 74]} /><Line s={W} o={0.6} w={2.5} dash="4 4" d="M64 26V64" /></>,
  // Balancing roll
  'b/roll-unlock': <><Gimbal on="r" x={46} /><Lock x={101} y={50} open /></>,
  'b/roll-fall': <><g opacity=".3"><Gimbal /></g><Gimbal rot={20} x={64} y={44} on="r" /><Arr s={RED} from={[96, 14]} to={[112, 46]} via={[112, 24]} /></>,
  'b/roll-done': <><Gimbal x={46} /><Lock x={101} y={50} /></>,
  'b/tip-test': <><g transform="translate(8 26) scale(.8)"><Gimbal rot={-10} x={60} y={36} /></g><Arr from={[60, 24]} to={[24, 32]} via={[40, 18]} w={3.5} /><Arr from={[60, 24]} to={[98, 32]} via={[80, 18]} w={3.5} /></>,
  // Balancing pan
  'b/pan-unlock': <><Gimbal on="p" x={46} /><Lock x={101} y={50} open /></>,
  'b/pan-lean': <><g transform="rotate(24 50 96) translate(6 12) scale(.88)"><Side /></g><Arr from={[14, 58]} to={[34, 16]} via={[14, 32]} /></>,
  'b/pan-swing': <><Top o={0.3} /><Top rot={30} /><Arr s={RED} from={[60, 10]} to={[100, 28]} via={[86, 8]} /></>,
  'b/pan-done': <><Top x={48} /><Tick x={100} y={28} /></>,
  'b/upright': <><Gimbal x={46} /><Line s={W} o={0.7} w={3} dash="5 5" d="M47 6V98" /><Cross x={100} y={34} /></>,
  'b/tired': <><Man x={34} y={94} h={62} /><Line s={INK} w={7} d="M42 68L70 70" /><g transform="rotate(24 78 74)"><Gimbal x={74} y={36} k={0.55} /></g><Shakes /></>,
  // Final check
  'b/hold3': <><Power x={42} y={50} r={28} /><text x="94" y="60" textAnchor="middle" fontSize="34" fontWeight="800" fill={W}>3s</text></>,
  'b/bars': <Bars c={[OK, HI, RED]} />,
  'b/red-bar': <Bars c={[OK, OK, RED]} />,
  'b/auto': <><R x={8} y={84} w={104} h={7} f={L} r={2} /><Gimbal k={0.82} x={58} y={30} on="ptr" /><Arr from={[20, 60]} to={[24, 28]} via={[8, 42]} w={3.5} /><Arr from={[102, 28]} to={[98, 62]} via={[114, 46]} w={3.5} /></>,
  'b/shake': <><Gimbal /><Shakes /></>,
  'b/beeps': <><Fill f={W} d="M18 40H32L50 24V76L32 60H18z" /><Line s={RED} w={5} d="M64 38Q72 50 64 62" /><Line s={RED} w={5} d="M84 38Q92 50 84 62" /></>,
  'b/hands-off': <><Gimbal x={42} k={0.9} /><g transform="translate(94 52)" fill={W}><rect x="-13" y="-4" width="24" height="26" rx="7" />{[-13, -6.5, 0, 6.5].map((x, i) => <rect key={x} x={x} y={[-20, -25, -24, -18][i]} width="5" height="26" rx="2.5" />)}</g><Line s={RED} w={6} d="M72 84L114 24" /></>,
  // Phone
  'b/clamp': <><Phone x={62} y={50} rot={90} k={0.95} /><R x={48} y={20} w={26} h={12} f={W} r={3} /><R x={48} y={68} w={26} h={12} f={W} r={3} /><Arr from={[61, 4]} to={[61, 15]} w={3.5} /><Arr from={[61, 97]} to={[61, 85]} w={3.5} /></>,
  'b/clamp-in': <><Line w={9} d="M30 92H98V44" /><g transform="translate(-4 -14)"><Phone x={54} y={46} rot={90} k={0.8} /><R x={42} y={24} w={22} h={44} f="none" /><R x={43} y={22} w={20} h={9} f={W} r={2} /><R x={43} y={61} w={20} h={9} f={W} r={2} /></g><Arr from={[98, 8]} to={[98, 34]} /></>,
  'b/phone-vertical': <><Gimbal load="none" x={54} y={44} /><Phone x={56} y={32} k={0.72} /><Arr from={[22, 52]} to={[34, 12]} via={[14, 26]} /></>,
  'b/phone-shake': <><Gimbal load="phone" /><Shakes /></>,
  'b/phone-button': <><Phone x={60} y={60} rot={90} k={0.95} /><R x={60} y={37} w={16} h={5} f={RED} r={2} /><R x={54} y={23} w={28} h={13} f={W} r={3} /><Arr from={[48, 29]} to={[22, 29]} /></>,
  // Saving a profile
  'b/read': <><Ruler y={62} /><Fill f={HI} d="M60 58L53 46H67z" /><Fill f={W} d="M34 28Q60 4 86 28Q60 52 34 28z" /><Dot x={60} y={28} r={9} f={INK} /></>,
  'b/angle-read': <><Ruler y={62} /><Fill f={HI} d="M60 58L53 46H67z" /><g transform="translate(-26 0)"><Fill f={W} d="M36 26Q56 8 76 26Q56 44 36 26z" /><Dot x={58} y={27} r={7} f={INK} /></g><Line s={RED} w={3} dash="5 4" d="M44 36L74 60" /></>,
  'b/photo': <><Ruler y={70} /><Phone x={60} y={40} rot={90} k={0.85} /><Frame x={40} y={30} w={40} h={20} /><Dot x={60} y={40} r={5} f={HI} /></>,
  'b/backup': <><Fill f={W} d="M34 12H72L88 28V72H34z" /><Fill f={L} d="M72 12V28H88z" /><Arr from={[61, 34]} to={[61, 62]} w={5} /><Line s={W} w={6} d="M22 74V88H100V74" /></>,
}
