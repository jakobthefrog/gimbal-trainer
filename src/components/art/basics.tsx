import type { ReactNode } from 'react'
import { Arr, B, Dot, Fill, Frame, Gimbal, HI, INK, L, Line, Man, R, W } from './shapes'

const RED = '#ff8a70'

/** Camera from the side, lens to the right. Larger and more detailed than Cam. */
const BigCam = ({ x, y, k = 1, rot = 0, zoom = 0, o = 1 }: { x: number; y: number; k?: number; rot?: number; zoom?: number; o?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={o}>
    <rect x="-20" y="-14" width="28" height="28" rx="4" fill={INK} /><rect x="-13" y="-19" width="13" height="7" rx="2" fill={INK} />
    <rect x="8" y="-10" width={20 + zoom} height="20" rx="2" fill={INK} /><rect x={24 + zoom} y="-10" width="4" height="20" fill={L} />
  </g>
)
const Phone = ({ x = 60, y = 50, rot = 0, k = 1 }: { x?: number; y?: number; rot?: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}><rect x="-20" y="-37" width="40" height="74" rx="6" fill={INK} /><rect x="-16" y="-31" width="32" height="62" rx="2" fill={L} /></g>
)
const Power = ({ x, y, r = 22 }: { x: number; y: number; r?: number }) => <><Dot x={x} y={y} r={r} f={INK} /><Line s={W} w={4} d={`M${x} ${y - r * 0.6}V${y - 2}M${x - r * 0.36} ${y - r * 0.34}A${r * 0.5} ${r * 0.5} 0 1 0 ${x + r * 0.36} ${y - r * 0.34}`} /></>
const Shakes = ({ s = RED }: { s?: string }) => <Line s={s} w={3.5} d="M14 24Q8 32 14 40T14 56M106 24Q112 32 106 40T106 56" />
const Legs = () => <Line s={INK} w={6} d="M60 72L24 92M60 72L96 92M60 72V94" />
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
  'b/tripod': <><R x={53} y={10} w={14} h={62} f={INK} r={4} /><Legs /><Arr from={[42, 66]} to={[16, 78]} /><Arr from={[78, 66]} to={[104, 78]} /></>,
  // Final check
  'b/shake': <><Gimbal /><Shakes /></>,
  'b/beeps': <><Fill f={W} d="M18 40H32L50 24V76L32 60H18z" /><Line s={RED} w={5} d="M64 38Q72 50 64 62" /><Line s={RED} w={5} d="M84 38Q92 50 84 62" /></>,
  'b/hands-off': <><Gimbal x={42} k={0.9} /><g transform="translate(94 52)" fill={W}><rect x="-13" y="-4" width="24" height="26" rx="7" />{[-13, -6.5, 0, 6.5].map((x, i) => <rect key={x} x={x} y={[-20, -25, -24, -18][i]} width="5" height="26" rx="2.5" />)}</g><Line s={RED} w={6} d="M72 84L114 24" /></>,
  // Phone
  'b/phone-vertical': <><Gimbal load="none" x={54} y={44} /><Phone x={56} y={32} k={0.72} /><Arr from={[22, 52]} to={[34, 12]} via={[14, 26]} /></>,
  // Saving a profile
  'b/read': <><Ruler y={62} /><Fill f={HI} d="M60 58L53 46H67z" /><Fill f={W} d="M34 28Q60 4 86 28Q60 52 34 28z" /><Dot x={60} y={28} r={9} f={INK} /></>,
  'b/angle-read': <><Ruler y={62} /><Fill f={HI} d="M60 58L53 46H67z" /><g transform="translate(-26 0)"><Fill f={W} d="M36 26Q56 8 76 26Q56 44 36 26z" /><Dot x={58} y={27} r={7} f={INK} /></g><Line s={RED} w={3} dash="5 4" d="M44 36L74 60" /></>,
  'b/photo': <><Ruler y={70} /><Phone x={60} y={40} rot={90} k={0.85} /><Frame x={40} y={30} w={40} h={20} /><Dot x={60} y={40} r={5} f={HI} /></>,
  'b/backup': <><Fill f={W} d="M34 12H72L88 28V72H34z" /><Fill f={L} d="M72 12V28H88z" /><Arr from={[61, 34]} to={[61, 62]} w={5} /><Line s={W} w={6} d="M22 74V88H100V74" /></>,
}
