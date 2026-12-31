import { useState } from 'react'
import { Backdrop } from './art/shapes'
import { Above, Behind, EDGE, Holder, M2, Mt3 } from './art/mt3'

/** lensup: lens to the sky. side: lens to the right. back: standing behind it. top: from above, lens away from you. topAcross: from above, lens to your left, handle leaning away. */
type View = 'lensup' | 'side' | 'back' | 'top' | 'topAcross'

const AXIS = { lensup: 'tilt', side: 'tilt', back: 'roll', top: 'pan', topAcross: 'pan' } as const

const label = { lensup: 'Seen from the side, lens up', side: 'Seen from the side', back: 'Seen from behind', top: 'Seen from above', topAcross: 'Seen from above, handle leaning away' }

/** The gimbal turning on one axis. `angle` is clockwise, `shift` moves the camera along its arm. */
function Swing({ view, angle, shift = 0 }: { view: View; angle: number; shift?: number }) {
  return (
    <svg className="art-A detail" viewBox="0 0 320 220" role="img" aria-label={`${label[view]}. The camera turns on the ${AXIS[view]} axis.`}>
      <Backdrop w={320} h={220} />
      {view === 'lensup' && <Mt3 x={150} y={98} rot={angle - 90} slide={shift * 0.6} open={['tilt']} on={['tilt-motor']} />}
      {view === 'side' && <Mt3 x={150} y={98} rot={angle} plate={shift} open={['tilt']} on={['tilt-motor']} />}
      {view === 'back' && <Behind x={146} y={140} rot={angle * 0.8} slide={shift} open={['roll']} on={['roll-motor']} />}
      {view === 'top' && <Above x={154} y={146} rot={angle} on={['pan-motor']} />}
      {view === 'topAcross' && <><Holder x={170} y={208} hand={[174, 168]} /><path d="M170 112L172 172" stroke={EDGE} strokeWidth="19" strokeLinecap="round" /><path d="M170 112L172 172" stroke={M2} strokeWidth="16" strokeLinecap="round" /><Above x={170} y={112} k={0.86} turn={-90} rot={-angle} slide={-shift} on={['pan-motor']} /></>}
      <text x="14" y={view === 'topAcross' ? 22 : 206} fontSize="13" fontWeight="700" fill="#fff">{view === 'topAcross' ? label[view] : label[view].replace('Seen from', 'From').replace(', lens up', '')}</text>
    </svg>
  )
}

const AXES = [
  { view: 'side', name: 'Tilt', says: 'The lens points up or down.' },
  { view: 'back', name: 'Roll', says: 'The horizon leans to one side.' },
  { view: 'top', name: 'Pan', says: 'The lens points left or right.' },
] as const

/** Pick an axis and move it. With the lock closed, nothing turns. */
export function AxisDemo({ withLock = false }: { withLock?: boolean }) {
  const [i, setI] = useState(0)
  const [push, setPush] = useState(18)
  const [locked, setLocked] = useState(withLock)
  const a = AXES[i]
  return (
    <figure className="anim gdemo">
      <Swing view={a.view} angle={locked ? 0 : push} />
      <div className="controls">
        <div className="seg" role="group" aria-label="Axis">
          {AXES.map((x, n) => <button key={x.name} aria-pressed={n === i} onClick={() => setI(n)}>{x.name}</button>)}
        </div>
        {withLock && (
          <div className="seg" role="group" aria-label="Motor lock">
            <button aria-pressed={locked} onClick={() => setLocked(true)}>Locked</button>
            <button aria-pressed={!locked} onClick={() => setLocked(false)}>Unlocked</button>
          </div>
        )}
        <input type="range" min="-30" max="30" value={push} aria-label={`Push the camera on the ${a.name.toLowerCase()} axis`} onChange={(e) => setPush(Number(e.target.value))} />
        <p className="says" role="status"><strong>{withLock ? (locked ? 'Locked: push it, nothing turns' : 'Unlocked: it turns freely') : a.name}</strong>
          {withLock ? (locked ? 'Good for packing, mounting and moving to the next axis.' : 'Needed for balancing this axis and before you power on.') : a.says}</p>
      </div>
    </figure>
  )
}

/** What to say on each side, from the manual p. 22-25. "right" means the camera sits too far right, so it falls right. */
const HINTS: Partial<Record<View, { name: string; left: [string, string]; right: [string, string] }>> = {
  lensup: { name: 'Lens up', left: ['Falls to the left', 'Move the camera right.'], right: ['Falls to the right', 'Move the camera left.'] },
  side: { name: 'Lens forward', left: ['Back-heavy: the lens rises', 'Turn the fine-tuning knob counterclockwise to move the camera forward.'], right: ['Front-heavy: the lens drops', 'Turn the fine-tuning knob clockwise to move the camera back.'] },
  back: { name: 'Roll', left: ['Rolls to the left', 'Slide the roll arm to move the camera right.'], right: ['Rolls to the right', 'Slide the roll arm to move the camera left.'] },
  topAcross: { name: 'Pan', left: ['The lens side swings away', 'Too much weight on the left. Slide the pan arm to the right.'], right: ['The back swings away', 'Too much weight on the right. Slide the pan arm to the left.'] },
}

/** Drag until the camera stops falling. Teaches the direction to correct, not a number. */
export function BalanceDemo({ views }: { views: View[] }) {
  const [i, setI] = useState(0)
  const [pos, setPos] = useState(22)
  const view = views[i]
  const h = HINTS[view]!
  const ok = Math.abs(pos) <= 2
  const [title, fix] = ok ? ['Balanced: it holds still', 'Now tighten it.'] : pos < 0 ? h.left : h.right
  return (
    <figure className="anim gdemo">
      <Swing view={view} angle={ok ? 0 : pos * 1.1} shift={pos * 0.7} />
      <div className="controls">
        {views.length > 1 && (
          <div className="seg" role="group" aria-label="Part">
            {views.map((v, n) => <button key={v} aria-pressed={n === i} onClick={() => { setI(n); setPos(n % 2 ? -20 : 22) }}>{HINTS[v]!.name}</button>)}
          </div>
        )}
        <input type="range" min="-30" max="30" value={pos} aria-label="Slide the camera" onChange={(e) => setPos(Number(e.target.value))} />
        <p className="says" role="status"><strong className={ok ? 'ok' : ''}>{title}</strong>{fix}</p>
      </div>
    </figure>
  )
}
