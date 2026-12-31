import type { ReactNode } from 'react'
import { Arr, B, Cam, Dot, Fill, Frame, HI, INK, L, Line, Man, R, W } from './shapes'

const RED = '#ff8a70'

/** The camera operator from the side, knees bent, facing right. y is the ground. */
const Walker = ({ x, y, o = 1 }: { x: number; y: number; o?: number }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <Dot x={2} y={-55} r={8} f={INK} />
    <Line s={INK} w={8} d="M0 -43L-3 -27" /><Line s={INK} w={7} d="M-3 -26L10 -15L3 -2H9M-3 -26L3 -13L-9 -2H-3" />
    <Line s={INK} w={5} d="M1 -41L7 -30L20 -31" /><Line s={L} w={4} d="M21 -26V-38" /><Cam x={22} y={-44} k={0.8} />
  </g>
)

export const pushInArt: Record<string, ReactNode> = {
  // When to use it
  'push-in/tension': <><Fill f={B} d="M0 0H120L84 26H36zM0 100H120L84 74H36z" /><Dot x={60} y={50} r={27} f={L} /><Dot x={50} y={46} r={3.6} f={INK} /><Dot x={70} y={46} r={3.6} f={INK} /><Line s={INK} w={3} d="M43 40L53 35M77 40L67 35M55 63Q60 59 65 63" /><Arr from={[6, 50]} to={[25, 50]} /><Arr from={[114, 50]} to={[95, 50]} /></>,
  'push-in/open': <><Dot x={22} y={22} r={8} f={L} /><Fill f={B} d="M14 84V46L60 16L106 46V84z" /><R x={0} y={84} w={120} h={16} f={INK} o={0.35} /><R x={48} y={48} w={24} h={36} f={L} /><Man x={60} y={84} h={28} /><R x={24} y={52} w={14} h={14} f={L} /><R x={82} y={52} w={14} h={14} f={L} /><Arr from={[18, 95]} to={[44, 80]} /><Arr from={[102, 95]} to={[76, 80]} /></>,
  'push-in/still': <><R x={0} y={72} w={120} h={28} /><Fill f={W} d="M36 42H76V62Q76 76 62 76H50Q36 76 36 62z" /><Line s={W} w={5} d="M77 47Q90 47 88 56T75 64" /><Line s={L} w={3.5} d="M48 34Q43 27 48 21T48 9M62 34Q57 27 62 21T62 9" /><ellipse cx="56" cy="80" rx="32" ry="5" fill={L} /><Arr from={[8, 90]} to={[26, 78]} /><Arr from={[112, 90]} to={[94, 78]} /></>,
  // Steps
  'push-in/end-first': <><R x={0} y={84} w={120} h={16} /><Man x={104} y={84} h={46} f={L} /><Walker x={64} y={84} /><Walker x={20} y={84} o={0.35} /><Arr from={[62, 93]} to={[14, 93]} /><Frame x={92} y={34} w={24} h={30} /></>,
  'push-in/low': <><R x={0} y={88} w={120} h={12} /><g transform="translate(-14 -6) scale(1.12)"><Walker x={60} y={84} /></g><Arr from={[24, 26]} to={[24, 56]} /><Arr from={[104, 84]} to={[72, 72]} via={[94, 70]} w={3.5} /></>,
  'push-in/hold': <><circle cx="42" cy="50" r="28" fill={L} /><R x={36} y={12} w={12} h={8} f={L} r={2} /><text x="42" y="62" textAnchor="middle" fontSize="33" fontWeight="800" fill={INK}>2</text><Arr from={[80, 50]} to={[110, 50]} w={6} /></>,
  'push-in/feet': <><R x={0} y={74} w={120} h={26} /><g transform="rotate(-20 24 74)"><Fill f={INK} d="M12 74V48H26V60Q44 60 46 74z" /></g><g transform="translate(58 0) rotate(16 46 74)"><Fill f={INK} d="M12 74V48H26V60Q44 60 46 74z" /></g><Arr from={[24, 34]} to={[94, 34]} via={[60, 12]} /><Line s={L} w={3} d="M8 82H112" dash="2 7" /></>,
  'push-in/land': <><Man x={102} y={88} h={64} f={L} /><R x={0} y={88} w={120} h={12} /><Line s={HI} w={5} d="M8 50H28" /><Line s={HI} w={5} d="M36 50H48" /><Line s={HI} w={5} d="M56 50H61" /><Dot x={70} y={50} r={3} f={HI} /><Line s={W} w={5} d="M81 30V70" /></>,
  // Common mistakes
  'push-in/bob': <><Line s={W} o={0.5} w={3} d="M6 50H114" dash="5 6" /><Line s={RED} w={5} d="M6 50Q18 16 30 50T54 50T78 50T102 50" /><Cam x={104} y={42} k={1.1} rot={-18} /></>,
  'push-in/drift': <><Line s={W} o={0.5} w={3} d="M60 6V94" dash="5 6" /><Man x={60} y={82} h={44} o={0.25} /><Man x={88} y={82} h={44} /><Arr s={RED} from={[58, 28]} to={[88, 28]} /><Frame x={7} y={17} w={106} h={66} o={0.8} /></>,
  'push-in/stop': <><Line s={RED} w={5} d="M10 34H76M10 50H80M10 66H76" /><R x={88} y={16} w={8} h={68} f={W} r={2} /><Line s={W} w={3.5} d="M102 32L112 26M103 50H114M102 68L112 74" /></>,
  'push-in/nothing': <><R x={46} y={30} w={28} h={52} f={L} /><Man x={60} y={82} h={36} /><Frame x={8} y={17} w={104} h={66} o={0.55} /><Frame x={13} y={21} w={94} h={58} /><Line s={RED} w={6} d="M86 34L100 48M100 34L86 48" /></>,
}
