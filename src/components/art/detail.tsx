import type { ReactNode } from 'react'
import { W } from './shapes'
import { Above, ArmLever, Base, BaseKnob, Behind, ClampLever, EDGE, Holder, LockBox, LowerPlate, Mark, Move, Mt3, Num, OK, Packed, Phone, PowerButton, RED, Remote, RoundKnob, Say, Shakes, SideCamera, Tag, TopCamera, UpperLever, UpperPlate, Zoom } from './mt3'
import { HI } from './shapes'

const ThreeLocks = ({ open }: { open: boolean }) => {
  const o = open ? (['tilt', 'roll', 'pan'] as const).slice() : []
  return (
    <>
      <Mt3 x={92} y={134} k={0.6} open={o} on={['tilt-lock', 'pan-lock']} /><Behind x={232} y={152} k={0.6} open={o} on={['roll-lock']} />
      <Zoom x={42} y={36} r={27} to={[75, 147]}><LockBox open={open} tilt /></Zoom><Say x={78} y={26} t="Tilt" a="start" />
      <Zoom x={282} y={190} r={24} to={[233, 164]}><LockBox open={open} /></Zoom><Say x={282} y={157} t="Roll" />
      <Zoom x={148} y={186} r={24} to={[88, 191]}><LockBox open={open} /></Zoom><Say x={148} y={153} t="Pan" />
    </>
  )
}
const Screen = ({ c }: { c: [string, string, string] }) => <>{['Tilt', 'Roll', 'Pan'].map((t, i) => <g key={t}><text x="-30" y={-46 + i * 23} fontSize="11" fontWeight="700" fill={W}>{t}</text><rect x="-2" y={-54 + i * 23} width="32" height="10" rx="5" fill={c[i]} /></g>)}</>
/** The pan check from above: you at the bottom, the handle leaning away, the camera across your body. */
const PanCheck = ({ rot = 0, slide = 0, o, on, x = 176 }: { rot?: number; slide?: number; o?: number; on?: ('pan-motor' | 'pan-arm')[]; x?: number }) => (
  <>{!o && <><Holder x={x} y={204} hand={[x + 4, 158]} /><path d={`M${x} 98L${x + 2} 164`} stroke={EDGE} strokeWidth="19" strokeLinecap="round" /><path d={`M${x} 98L${x + 2} 164`} stroke="#b4bfc9" strokeWidth="16" strokeLinecap="round" /></>}
    <Above x={x} y={92} k={0.86} turn={-90} rot={rot} slide={slide} on={on} o={o} only={o ? 'camera' : undefined} /></>
)

/** Detailed pictures on a 320 x 220 canvas. Mistake pictures lose 10 units at the top and bottom, results 30. */
export const detailArt: Record<string, ReactNode> = {
  // Balancing tilt
  'd/tilt-result': <><Mt3 x={98} y={104} k={0.78} rot={-90} /><Mt3 x={232} y={104} k={0.78} /></>,
  'd/tilt-up': <><Mt3 x={222} y={98} rot={-90} open={['tilt']} on={['tilt-lock']} /><Zoom x={58} y={100} to={[191, 121]} t="Tilt lock"><LockBox open tilt /></Zoom><Move from={[296, 74]} to={[296, 26]} /></>,
  'd/tilt-base': <><Mt3 x={204} y={98} rot={-90} open={['tilt']} on={['base-knob']} /><Zoom x={56} y={62} to={[250, 80]} t="Base knob"><BaseKnob open /></Zoom><Move from={[266, 158]} to={[236, 158]} /><Move from={[272, 158]} to={[302, 158]} /></>,
  'd/tilt-forward': <><Mt3 x={148} y={98} rot={16} o={0.28} only="camera" /><Mt3 x={148} y={98} rot={-16} o={0.28} only="camera" /><Mt3 x={148} y={98} open={['tilt']} on={['tilt-motor']} /><Move from={[258, 82]} to={[254, 42]} /><Move from={[258, 112]} to={[254, 152]} /><Say x={250} y={30} t="Rises" /><Say x={250} y={176} t="Drops" /></>,
  'd/tilt-fine': <><Mt3 x={112} y={98} rot={12} plate={5} open={['tilt']} on={['plate', 'fine-knob']} /><Zoom x={270} y={46} r={38} to={[78, 137]}><RoundKnob /></Zoom><Say x={262} y={102} t="Knob clockwise" /><Zoom x={270} y={152} r={38} to={[112, 148]} t="Lever open"><UpperLever open /></Zoom><Move from={[112, 24]} to={[62, 24]} /><Say x={122} y={29} t="Camera back" a="start" /></>,
  'd/tilt-done': <><Mt3 x={162} y={98} on={['tilt-lock']} /><Zoom x={48} y={56} r={38} n={2} to={[136, 117]} t="Tilt locked"><LockBox open={false} tilt /></Zoom><Zoom x={268} y={158} r={38} n={1} to={[172, 150]} t="Lever closed"><UpperLever open={false} /></Zoom></>,
  'd/tilt-half': <><Mt3 x={84} y={98} k={0.78} /><Mt3 x={240} y={98} k={0.78} rot={-48} /><Mark x={36} y={34} ok /><Mark x={292} y={150} ok={false} /></>,
  'd/tilt-zoomed': <><Mt3 x={132} y={96} rot={13} zoom={30} /><Move s={RED} from={[262, 60]} to={[254, 110]} /></>,

  // Balancing roll
  'd/roll-result': <><Behind x={150} y={146} /><Mark x={264} y={62} ok /></>,
  'd/roll-unlock': <><Behind x={196} y={132} open={['roll']} on={['roll-lock']} /><Zoom x={58} y={92} to={[197, 155]} t="Roll lock"><LockBox open /></Zoom></>,
  'd/roll-fall': <><Behind x={146} y={134} o={0.28} only="camera" /><Behind x={146} y={134} rot={17} open={['roll']} on={['roll-motor']} /><Move s={RED} from={[240, 30]} to={[284, 88]} via={[278, 48]} /></>,
  'd/roll-slide': <><Behind x={196} y={132} open={['roll']} on={['roll-arm', 'roll-lever']} /><Zoom x={56} y={64} to={[170, 137]} t="Roll lever"><ArmLever open /></Zoom><Move from={[258, 172]} to={[228, 172]} /><Move from={[266, 172]} to={[296, 172]} /></>,
  'd/roll-done': <><Behind x={166} y={132} on={['roll-lock']} /><Zoom x={50} y={62} r={38} n={1} to={[140, 137]} t="Lever closed"><ArmLever open={false} /></Zoom><Zoom x={270} y={158} r={38} n={2} to={[168, 151]} t="Roll locked"><LockBox open={false} /></Zoom></>,
  'd/roll-tip': <><Behind x={146} y={138} k={0.95} rot={10} o={0.3} only="camera" /><Behind x={146} y={138} k={0.95} rot={-8} /><Move from={[150, 30]} to={[96, 40]} via={[122, 22]} /><Move from={[158, 30]} to={[214, 42]} via={[186, 22]} /></>,
  'd/roll-slip': <><Behind x={190} y={138} slide={16} on={['roll-lever']} /><Zoom x={58} y={86} to={[164, 143]}><ArmLever open /></Zoom><Move s={RED} from={[232, 170]} to={[282, 170]} /></>,

  // Balancing pan
  'd/pan-result': <><g transform="translate(30 32) scale(.8)"><PanCheck /></g><Mark x={284} y={62} ok /></>,
  'd/pan-unlock': <><Mt3 x={216} y={66} open={['pan']} on={['pan-lock']} /><Zoom x={62} y={92} to={[207, 165]} t="Pan lock"><LockBox open /></Zoom></>,
  'd/pan-lean': <><PanCheck on={['pan-arm']} /><Move from={[258, 176]} to={[258, 128]} /><Say x={258} y={198} t="Lean away" /><Say x={58} y={172} t="Across you" /></>,
  'd/pan-swing': <><PanCheck o={0.28} /><PanCheck rot={20} on={['pan-motor']} /><Move s={RED} from={[36, 92]} to={[52, 34]} via={[32, 58]} /><Say x={62} y={176} t="Heavy side" /><Say x={62} y={193} t="swings away" /></>,
  'd/pan-slide': <><PanCheck x={214} on={['pan-arm']} /><Zoom x={52} y={148} r={38} to={[186, 92]} t="Lever open"><ArmLever open above /></Zoom><Move from={[128, 22]} to={[92, 22]} /><Move from={[138, 22]} to={[174, 22]} /></>,
  'd/pan-done': <><PanCheck x={214} /><Zoom x={52} y={148} r={38} to={[186, 92]} t="Lever closed"><ArmLever open={false} above /></Zoom><Mark x={294} y={34} ok /></>,
  'd/pan-upright': <><Mt3 x={82} y={78} k={0.72} /><g transform="rotate(28 196 190)"><Mt3 x={204} y={88} k={0.66} /></g><Mark x={34} y={34} ok={false} /><Mark x={296} y={184} ok /></>,
  'd/pan-tired': <><PanCheck /><Shakes l={26} r={286} y={92} /></>,

  // The three axes
  'd/axes-result': <><Mt3 x={62} y={104} k={0.5} rot={-10} on={['tilt-motor']} /><Behind x={150} y={126} k={0.5} rot={-9} on={['roll-motor']} /><Above x={252} y={116} k={0.5} rot={14} on={['pan-motor']} /><Say x={56} y={58} t="Tilt" /><Say x={164} y={58} t="Roll" /><Say x={226} y={58} t="Pan" /></>,
  'd/tilt-move': <><Mt3 x={148} y={98} rot={-26} o={0.28} only="camera" /><Mt3 x={148} y={98} rot={12} open={['tilt']} on={['tilt-motor']} /><Move from={[256, 46]} to={[250, 136]} via={[274, 92]} /></>,
  'd/roll-move': <><Behind x={146} y={134} rot={-14} o={0.28} only="camera" /><Behind x={146} y={134} rot={13} open={['roll']} on={['roll-motor']} /><Move from={[72, 40]} to={[214, 34]} via={[140, 2]} /></>,
  'd/pan-move': <><Above x={150} y={146} rot={-24} o={0.28} only="camera" /><Above x={150} y={146} rot={16} on={['pan-motor']} /><Move from={[72, 42]} to={[232, 46]} via={[150, -6]} /></>,
  'd/tilt-pan': <><Mt3 x={72} y={92} k={0.72} on={['tilt-motor']} /><Move from={[146, 88]} to={[146, 48]} /><Move from={[146, 98]} to={[146, 138]} /><Above x={236} y={132} k={0.72} on={['pan-motor']} /><Move from={[232, 32]} to={[192, 34]} /><Move from={[242, 32]} to={[282, 34]} /><Say x={72} y={34} t="Tilt" /><Say x={300} y={180} t="Pan" /></>,
  'd/drop': <><Mt3 x={138} y={92} o={0.28} only="camera" /><Mt3 x={138} y={92} rot={44} open={['tilt']} on={['tilt-lock']} /><Move s={RED} from={[244, 76]} to={[222, 164]} via={[250, 124]} /></>,

  // Locks and levers
  'd/locks-result': <><Zoom x={88} y={104} r={54} t="Lock: stops turning"><LockBox open={false} /></Zoom><Zoom x={232} y={104} r={54} t="Lever: lets it slide"><ArmLever open /></Zoom></>,
  'd/three-closed': <ThreeLocks open={false} />,
  'd/three-open': <ThreeLocks open />,
  'd/lock-open': <><Mt3 x={210} y={98} rot={-14} o={0.28} only="camera" /><Mt3 x={210} y={98} rot={12} open={['tilt']} on={['tilt-lock']} /><Zoom x={56} y={74} to={[179, 121]} t="Down is open"><LockBox open tilt /></Zoom><Move from={[306, 70]} to={[302, 128]} via={[316, 100]} /></>,
  'd/pan-lever': <><Mt3 x={214} y={86} open={['pan']} on={['pan-arm', 'pan-lever']} /><Zoom x={56} y={64} to={[205, 154]} t="Pan lever"><ArmLever open above /></Zoom><Move from={[254, 176]} to={[224, 176]} /><Move from={[262, 176]} to={[292, 176]} /></>,
  'd/locked-power': <><Zoom x={84} y={104} r={50}><PowerButton /></Zoom><Zoom x={232} y={104} r={50}><LockBox open={false} /></Zoom><Mark x={158} y={104} ok={false} /></>,
  'd/stuck': <><Behind x={196} y={138} /><Zoom x={58} y={92} to={[170, 143]}><ArmLever open={false} /></Zoom><Move s={RED} from={[262, 172]} to={[226, 172]} /><path d="M218 158V186" stroke={RED} strokeWidth="6" strokeLinecap="round" /></>,
  'd/lock-lever': <><Zoom x={86} y={110} r={56}><LockBox open={false} /></Zoom><Zoom x={234} y={110} r={56}><ArmLever open /></Zoom></>,
  'd/two-knobs': <><Zoom x={86} y={110} r={56}><BaseKnob open /></Zoom><Zoom x={234} y={110} r={56}><RoundKnob /></Zoom></>,

  // Fold and unfold
  'd/fold-result': <><Packed x={88} y={112} k={0.72} /><Move from={[146, 96]} to={[190, 96]} /><Behind x={238} y={128} k={0.72} load="base" /></>,
  'd/tripod': <><Packed x={160} y={76} k={0.86} legs /><Move from={[112, 172]} to={[74, 182]} /><Move from={[208, 172]} to={[246, 182]} /></>,
  'd/two-open': <><Packed x={160} y={104} /><Zoom x={48} y={164} r={36} to={[124, 96]}><LockBox open /></Zoom><Say x={48} y={118} t="Tilt" /><Zoom x={272} y={164} r={36} to={[192, 102]}><LockBox open /></Zoom><Say x={272} y={118} t="Roll" /></>,
  'd/unfold': <><Packed x={84} y={112} k={0.78} /><Move from={[38, 42]} to={[92, 38]} via={[64, 20]} /><Move from={[152, 112]} to={[184, 112]} w={4} s={W} /><Behind x={232} y={132} k={0.78} load="none" on={['tilt-arm']} /></>,
  'd/two-closed': <><Behind x={150} y={128} load="none" on={['tilt-lock', 'roll-lock']} /><Zoom x={274} y={150} r={36} to={[216, 91]} t="Tilt"><LockBox open={false} tilt /></Zoom><Zoom x={52} y={100} r={36} to={[151, 147]} t="Roll"><LockBox open={false} /></Zoom></>,
  'd/base-in': <><Behind x={204} y={142} load="none" /><g transform="translate(204 90)"><Base c={(p, f) => (p === 'base-knob' ? HI : f)} /></g><Move from={[196, 24]} to={[196, 54]} /><Zoom x={58} y={92} to={[254, 68]} t="Base knob"><BaseKnob open /></Zoom></>,
  'd/fold-stuck': <><Packed x={210} y={100} /><Zoom x={62} y={132} to={[174, 92]}><LockBox open={false} /></Zoom><Move s={RED} from={[110, 36]} to={[140, 22]} /></>,
  'd/base-loose': <><Behind x={160} y={148} load="none" /><g transform="rotate(-11 214 126)"><g transform="translate(160 148)"><Base c={(p, f) => (p === 'base-knob' ? HI : f)} /></g></g><Move s={RED} from={[104, 124]} to={[104, 92]} /><Move s={RED} from={[104, 146]} to={[104, 178]} /></>,

  // Mounting the R5
  'd/mount-result': <><Mt3 x={140} y={100} k={0.92} /><Mark x={270} y={62} ok /></>,
  'd/plates': <><g transform="translate(190 -4) scale(1.75)"><g transform="translate(0 -4)"><UpperPlate /></g><g transform="translate(0 40)"><LowerPlate c={(p, f) => (p === 'plate-knob' ? HI : f)} /></g></g><Move from={[178, 112]} to={[178, 74]} /><Tag x={246} y={26} t="Stop" to={[221, 32]} /><Zoom x={50} y={62} r={36} to={[116, 126]} t="Loosen"><RoundKnob back /></Zoom><Say x={196} y={164} t="Lower plate" /></>,
  'd/plate-on': <><g transform="translate(140 84) scale(1.4)"><SideCamera /><g transform="translate(0 16)"><UpperPlate /></g></g><Move from={[128, 206]} to={[128, 168]} /><Tag x={222} y={164} t="Stop" to={[165, 142]} /></>,
  'd/join': <><g transform="translate(140 66) scale(1.15)"><SideCamera /><UpperPlate /><g transform="translate(0 40)"><LowerPlate c={(p, f) => (p === 'plate-knob' ? HI : f)} /></g></g><Move from={[137, 108]} to={[137, 142]} /><Say x={222} y={128} t="Click" /><Zoom x={266} y={168} r={36} to={[92, 154]}><RoundKnob /></Zoom><Say x={200} y={212} t="Tighten" /></>,
  'd/width': <><Behind x={214} y={140} load="base" out={26} on={['base']} /><Move from={[164, 88]} to={[118, 88]} /><Zoom x={52} y={64} r={38} to={[214, 124]} t="Lower lever"><ArmLever open /></Zoom></>,
  'd/onto': <><Mt3 x={96} y={98} plate={54} on={['plate']} /><Move from={[236, 32]} to={[182, 32]} /><Zoom x={272} y={164} r={38} to={[108, 150]}><UpperLever open /></Zoom><Say x={206} y={206} t="Upper lever" /></>,
  'd/twist': <><g transform="translate(150 150)"><g transform="rotate(20)"><TopCamera /></g><path d="M-14 -66H16V24H-14z" fill={W} fillOpacity=".35" stroke={W} strokeWidth="3" strokeDasharray="6 5" /></g><Say x={62} y={150} t="Plate" /><Move s={RED} from={[132, 40]} to={[232, 72]} via={[196, 24]} /></>,
  'd/battery': <><Mt3 x={176} y={128} k={0.9} load="plate" on={['plate-knob']} /><g transform="translate(176 66) scale(.9)"><SideCamera /><UpperPlate /></g><Move from={[276, 88]} to={[276, 42]} /><Zoom x={52} y={92} r={36} to={[138, 161]}><RoundKnob back /></Zoom></>,

  // Mounting the phone
  'd/phone-result': <><Behind x={150} y={134} load="phone" /><Mark x={266} y={62} ok /></>,
  'd/clamp': <><g transform="translate(150 108) scale(1.7)"><Phone arm={72} /></g><Move from={[150, 14]} to={[150, 44]} /><Move from={[150, 206]} to={[150, 174]} /></>,
  'd/clamp-in': <><Behind x={204} y={150} load="none" /><g transform="translate(202 52)"><Phone arm={52} /></g><Move from={[284, 26]} to={[284, 70]} /><Zoom x={56} y={132} to={[252, 54]} t="Clamp lever"><ClampLever open /></Zoom></>,
  'd/phone-order': <><Behind x={148} y={132} load="phone" on={['tilt-motor', 'roll-motor', 'pan-motor']} /><Num x={248} y={74} n={1} /><Num x={118} y={146} n={2} /><Num x={178} y={172} n={3} /><Say x={264} y={79} t="Tilt" a="start" /><Say x={102} y={151} t="Roll" a="end" /><Say x={194} y={177} t="Pan" a="start" /></>,
  'd/phone-auto': <><Behind x={96} y={138} k={0.9} load="phone" on={['tilt-motor', 'roll-motor', 'pan-motor']} /><Remote x={262} y={112} k={1.05}><text x="0" y="-44" textAnchor="middle" fontSize="11" fontWeight="700" fill={W}>M. Strength</text><rect x="-31" y="-24" width="62" height="25" rx="5" fill={HI} /><text x="0" y="-13" textAnchor="middle" fontSize="9.500" fontWeight="800" fill={EDGE}>Auto</text><text x="0" y="-3" textAnchor="middle" fontSize="9.500" fontWeight="800" fill={EDGE}>Calibration</text></Remote></>,
  'd/phone-vertical': <><Behind x={160} y={132} load="phone-upright" /><Move from={[78, 96]} to={[106, 26]} via={[76, 48]} /><Say x={62} y={122} t="90°" /></>,
  'd/phone-shake': <><Behind x={148} y={138} load="phone" /><Shakes l={62} r={258} /></>,
  'd/phone-button': <><g transform="translate(160 122) scale(1.6)"><rect x="4" y="-28" width="26" height="6" rx="2" fill={RED} stroke={EDGE} /><Phone /></g><Move from={[130, 58]} to={[88, 58]} /></>,

  // Final check
  'd/check-result': <><Behind x={112} y={138} k={0.92} on={['tilt-motor', 'roll-motor', 'pan-motor']} /><Remote x={256} y={116} k={0.86}><Screen c={[OK, OK, OK]} /></Remote></>,
  'd/hold-power': <><Mt3 x={190} y={-46} k={1.5} on={['power']} /><Zoom x={62} y={100} r={46} to={[139, 123]}><PowerButton /></Zoom><Say x={62} y={168} t="Hold 3 seconds" /></>,
  'd/bars': <><Remote x={102} y={110} k={1.2}><Screen c={[OK, HI, RED]} /></Remote><Say x={178} y={52} t="Green: balanced" a="start" /><Say x={178} y={80} t="Yellow: slightly off" a="start" /><Say x={178} y={107} t="Red: do it again" a="start" /></>,
  'd/auto': <><Behind x={96} y={138} k={0.9} on={['tilt-motor', 'roll-motor', 'pan-motor']} /><Remote x={262} y={112} k={1.05}><text x="0" y="-44" textAnchor="middle" fontSize="11" fontWeight="700" fill={W}>M. Strength</text><rect x="-31" y="-24" width="62" height="25" rx="5" fill={HI} /><text x="0" y="-13" textAnchor="middle" fontSize="9.500" fontWeight="800" fill={EDGE}>Auto</text><text x="0" y="-3" textAnchor="middle" fontSize="9.500" fontWeight="800" fill={EDGE}>Calibration</text></Remote></>,
  'd/horizon': <><path d="M20 78H196" stroke={W} strokeWidth="2.500" strokeDasharray="7 6" /><Behind x={98} y={136} k={0.9} rot={7} /><Remote x={262} y={112} k={1.05}><rect x="4" y="18" width="32" height="15" rx="7.500" fill={HI} stroke={EDGE} /><text x="20" y="29.500" textAnchor="middle" fontSize="11" fontWeight="800" fill={EDGE}>M</text><text x="0" y="-18" textAnchor="middle" fontSize="26" fontWeight="800" fill={W}>5x</text></Remote></>,
  'd/shake': <><Behind x={148} y={138} /><Shakes l={82} r={258} /></>,
  'd/red-bar': <Remote x={160} y={136} k={1.45}><Screen c={[OK, OK, RED]} /></Remote>,

  // The parts
  'd/parts-result': <><Mt3 x={96} y={98} k={0.86} on={['tilt-motor', 'tilt-lock', 'pan-lock']} /><Behind x={236} y={134} k={0.86} on={['roll-motor', 'roll-lock']} /></>,
  'd/handle': <><Behind x={86} y={-22} k={1.45} on={['remote', 'roller']} /><Mt3 x={272} y={-72} k={1.45} on={['power', 'trigger']} /><Tag x={46} y={102} t="Roller" to={[57, 68]} a="end" /><Tag x={56} y={142} t="Remote" to={[80, 102]} a="end" /><Tag x={166} y={104} t="Power" to={[221, 92]} a="end" /><Say x={286} y={124} t="Trigger" /></>,
  'd/pan-parts': <><Mt3 x={126} y={70} on={['pan-motor', 'pan-arm', 'pan-lock', 'pan-lever']} /><Tag x={214} y={130} t="Lever" to={[126, 138]} /><Tag x={214} y={150} t="Arm" to={[138, 146]} /><Tag x={214} y={170} t="Motor" to={[116, 154]} /><Tag x={214} y={190} t="Lock" to={[120, 165]} /></>,
  'd/roll-parts': <><Behind x={138} y={124} on={['roll-motor', 'roll-arm', 'roll-lock', 'roll-lever']} /><Tag x={76} y={134} t="Lever" to={[112, 129]} a="end" /><Tag x={238} y={122} t="Arm" to={[184, 114]} /><Tag x={76} y={160} t="Motor" to={[130, 130]} a="end" /><Tag x={222} y={152} t="Lock" to={[139, 144]} /></>,
  'd/tilt-parts': <><Mt3 x={166} y={98} on={['tilt-motor', 'tilt-arm', 'tilt-lock']} /><Tag x={64} y={46} t="Motor" to={[156, 92]} a="end" /><Tag x={64} y={96} t="Lock" to={[136, 118]} a="end" /><Tag x={232} y={166} t="Arm" to={[168, 144]} /></>,
  'd/base-parts': <><Mt3 x={162} y={42} k={1.55} on={['base', 'base-knob', 'fine-knob']} /><Tag x={246} y={158} t="Base knob" to={[193, 113]} /><Tag x={90} y={32} t="Fine-tuning" to={[118, 110]} a="end" /><Say x={90} y={49} t="knob" a="end" /><Tag x={246} y={134} t="Levers" to={[182, 120]} /></>,
}
