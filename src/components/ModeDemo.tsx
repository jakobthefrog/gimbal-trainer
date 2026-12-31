import { useState } from 'react'
import { AXIS_NAMES, followsIn, type Axis, type ModeId } from '../content/modes'
import { Horizontal, Pose, View } from './art/modes'

const HANDS = { pan: 'Turn your body', tilt: 'Lean the handle', roll: 'Tip the handle sideways' } as const
const FROM = { pan: 'From above', tilt: 'From the side', roll: 'From behind' } as const
const EFFECT = {
  pan: ['The picture swings with you.', 'The camera keeps pointing the same way.'],
  tilt: ['The lens looks up and down with you.', 'The lens stays level.'],
  roll: ['The horizon leans with you.', 'The horizon stays level.'],
} as const
const POS = { pan: { x: 92, y: 100 }, tilt: { x: 98, y: 82 }, roll: { x: 88, y: 124 } } as const

/** Move the handle and see what the camera does. With no modes given, you switch each axis yourself. */
export function ModeDemo({ modes, start = 'pan' }: { modes: ModeId[]; start?: Axis }) {
  const [mode, setMode] = useState<ModeId | undefined>(modes[0])
  const [axis, setAxis] = useState<Axis>(start)
  const [push, setPush] = useState(18)
  const [own, setOwn] = useState<Axis[]>([])
  const follows = mode ? followsIn(mode, axis) : own.includes(axis)
  const c = follows ? push : 0
  return (
    <figure className="anim gdemo">
      <svg className="art-B detail" viewBox="0 0 320 220" role="img" aria-label={`${FROM[axis]}: the camera ${follows ? 'follows the handle' : 'holds still'}.`}>
        <rect width="320" height="220" fill="var(--art-a)" />
        <Pose axis={axis} {...POS[axis]} k={0.6} h={push} c={c} />
        <View x={194} y={64} w={112} {...{ [axis]: c }} />
        <text x="14" y="24" fontSize="13" fontWeight="700" fill="#fff">{FROM[axis]}</text>
        <text x="250" y="158" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">What you film</text>
      </svg>
      <div className="controls">
        {modes.length > 1 && <div className="seg" role="group" aria-label="Mode">{modes.map((m) => <button key={m} aria-pressed={m === mode} onClick={() => setMode(m)}>{m === 'L' ? 'Lock' : m}</button>)}</div>}
        <div className="seg" role="group" aria-label="Movement">{AXIS_NAMES.map((a) => <button key={a.id} aria-pressed={a.id === axis} onClick={() => setAxis(a.id)}>{a.name}</button>)}</div>
        {!mode && (
          <div className="seg" role="group" aria-label={`Follow on ${axis}`}>
            <button aria-pressed={!follows} onClick={() => setOwn(own.filter((a) => a !== axis))}>Follow off</button>
            <button aria-pressed={follows} onClick={() => setOwn([...own.filter((a) => a !== axis), axis])}>Follow on</button>
          </div>
        )}
        <input type="range" min="-28" max="28" value={push} aria-label={HANDS[axis]} onChange={(e) => setPush(Number(e.target.value))} />
        <p className="says" role="status"><strong>{follows ? 'It follows your hands' : 'It holds still'}</strong>{EFFECT[axis][follows ? 0 : 1]}{!mode && own.length === 0 ? ' All three off is All Lock.' : ''}</p>
      </div>
    </figure>
  )
}

/** Only pan turns, and the lens looks along the handle, so the picture spins around its centre. */
export function InceptionDemo() {
  const [turn, setTurn] = useState(60)
  return (
    <figure className="anim gdemo">
      <svg className="art-B detail" viewBox="0 0 320 220" role="img" aria-label="Handle held level. The picture spins around its centre.">
        <rect width="320" height="220" fill="var(--art-a)" />
        <Horizontal x={128} y={124} k={0.6} /><View x={194} y={64} w={112} roll={turn} />
        <text x="14" y="24" fontSize="13" fontWeight="700" fill="#fff">From the side, handle level</text>
        <text x="250" y="158" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">What you film</text>
      </svg>
      <div className="controls">
        <input type="range" min="0" max="360" value={turn} aria-label="Turn the pan axis" onChange={(e) => setTurn(Number(e.target.value))} />
        <p className="says" role="status"><strong>{turn % 360 === 0 ? 'Level' : turn === 180 ? 'Upside down' : 'Spinning'}</strong>The middle of the picture stays put. Everything else turns around it.</p>
      </div>
    </figure>
  )
}
