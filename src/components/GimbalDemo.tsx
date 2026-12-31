import { useState } from 'react'

/** lensup: lens to the sky. side: lens to the right. back: standing behind it. top: from above, lens away from you. */
type View = 'lensup' | 'side' | 'back' | 'top'

const AXIS = { lensup: 'tilt', side: 'tilt', back: 'roll', top: 'pan' } as const

/**
 * A simplified gimbal turning on one axis. `angle` is clockwise, `shift` moves the camera along its arm.
 * The arm layout follows the drawings in the manual (p. 3, 22-25).
 */
function Swing({ view, angle, shift = 0 }: { view: View; angle: number; shift?: number }) {
  const turn = (x: number, y: number) => ({ className: 'swing', style: { transform: `rotate(${angle}deg)`, transformOrigin: `${x}px ${y}px` } })
  const color = `var(--${AXIS[view]})`
  const label = { lensup: 'Seen from the side, lens up', side: 'Seen from the side', back: 'Seen from behind', top: 'Seen from above' }[view]
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label={`${label}. The camera turns on the ${AXIS[view]} axis.`}>
      <text x="16" y="24" fontSize="13" fontWeight="700" fill="var(--muted)">{label}</text>
      {view !== 'top' && <rect x="150" y="146" width="20" height="60" rx="6" fill="var(--ink)" />}

      {(view === 'side' || view === 'lensup') && <>
        <path d="M160 146V136H196Q206 136 206 124L160 88" fill="none" stroke="var(--muted)" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
        <g {...turn(160, 86)}>
          <g transform={`translate(${shift} 0)`}>
            <g transform={view === 'lensup' ? 'rotate(-90 160 86)' : undefined}>
              <rect x="122" y="60" width="52" height="46" rx="7" fill="var(--ink)" /><rect x="134" y="51" width="22" height="12" rx="4" fill="var(--ink)" />
              <rect x="174" y="66" width="44" height="34" rx="4" fill="var(--ink)" /><rect x="210" y="66" width="8" height="34" fill={color} />
              <rect x="118" y="108" width="76" height="6" rx="2" fill="var(--muted)" />
            </g>
          </g>
        </g>
        <circle cx="160" cy="86" r="13" fill={color} />
      </>}

      {view === 'back' && <>
        <path d="M160 146L142 126" stroke="var(--muted)" strokeWidth="9" strokeLinecap="round" />
        <g {...turn(142, 122)}>
          <g transform={`translate(${shift} 0)`}>
            <path d="M142 122Q206 130 222 98V78" fill="none" stroke="var(--muted)" strokeWidth="9" strokeLinecap="round" />
            <rect x="108" y="48" width="94" height="58" rx="8" fill="var(--ink)" /><rect x="132" y="38" width="32" height="14" rx="4" fill="var(--ink)" />
            <rect x="117" y="58" width="54" height="38" rx="3" fill="var(--line)" /><path d="M117 80L134 68L148 78L158 72L171 80V96H117z" fill="var(--muted)" />
            <circle cx="222" cy="74" r="13" fill="var(--muted)" />
          </g>
        </g>
        <circle cx="142" cy="122" r="13" fill={color} />
      </>}

      {view === 'top' && <>
        <g {...turn(160, 110)}>
          <g transform={`translate(${shift} 0)`}>
            <path d="M160 110V134H216V92" fill="none" stroke="var(--muted)" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
            <rect x="122" y="84" width="80" height="34" rx="7" fill="var(--ink)" /><rect x="142" y="40" width="40" height="46" rx="4" fill="var(--ink)" /><rect x="142" y="40" width="40" height="8" fill={color} />
          </g>
        </g>
        <circle cx="160" cy="134" r="13" fill={color} />
      </>}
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
const HINTS: Record<View, { name: string; left: [string, string]; right: [string, string] }> = {
  lensup: { name: 'Lens up', left: ['Falls to the left', 'Move the camera right.'], right: ['Falls to the right', 'Move the camera left.'] },
  side: { name: 'Lens forward', left: ['Back-heavy: the lens rises', 'Turn the fine-tuning knob counterclockwise to move the camera forward.'], right: ['Front-heavy: the lens drops', 'Turn the fine-tuning knob clockwise to move the camera back.'] },
  back: { name: 'Roll', left: ['Rolls to the left', 'Slide the roll arm to move the camera right.'], right: ['Rolls to the right', 'Slide the roll arm to move the camera left.'] },
  top: { name: 'Pan', left: ['The lens swings left', 'Slide the pan arm to the right.'], right: ['The lens swings right', 'Slide the pan arm to the left.'] },
}

/** Drag until the camera stops falling. Teaches the direction to correct, not a number. */
export function BalanceDemo({ views }: { views: View[] }) {
  const [i, setI] = useState(0)
  const [pos, setPos] = useState(22)
  const view = views[i]
  const h = HINTS[view]
  const ok = Math.abs(pos) <= 2
  const [title, fix] = ok ? ['Balanced: it holds still', 'Now tighten it.'] : pos < 0 ? h.left : h.right
  return (
    <figure className="anim gdemo">
      <Swing view={view} angle={ok ? 0 : pos * 1.1} shift={pos * 0.7} />
      <div className="controls">
        {views.length > 1 && (
          <div className="seg" role="group" aria-label="Part">
            {views.map((v, n) => <button key={v} aria-pressed={n === i} onClick={() => { setI(n); setPos(n % 2 ? -20 : 22) }}>{HINTS[v].name}</button>)}
          </div>
        )}
        <input type="range" min="-30" max="30" value={pos} aria-label="Slide the camera" onChange={(e) => setPos(Number(e.target.value))} />
        <p className="says" role="status"><strong className={ok ? 'ok' : ''}>{title}</strong>{fix}</p>
      </div>
    </figure>
  )
}
