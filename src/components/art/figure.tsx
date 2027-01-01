import { C1, C3, EDGE } from './mt3'

const INK = '#0f1318', LEG = 24
type Side = {
  x: number; /** The ground. */ y: number; k?: number; o?: number; f?: string
  /** Step cycle in radians. */ t?: number; /** Half a step. 0 stands still. */ stride?: number; /** Walks backward while facing right. */ back?: boolean
  /** Distance between the feet when standing. */ apart?: number
  /** 0 is straight legs, 1 is soft knees. */ bend?: number; /** Extra height, for bouncing. */ up?: number
  /** Carries the gimbal. */ rig?: boolean; /** Handle and camera, degrees clockwise. */ handle?: number; cam?: number
  /** How far the hands drop below the chest. Below zero they rise. */ drop?: number
  /** Light edge on the camera side. */ rim?: string
}

/** Someone from the side, facing right, about 95 units tall. The knees are solved so they always bend forward. */
export function Figure({ x, y, k = 1, o = 1, f = INK, t = 0, stride = 0, back, apart = 0, bend = 1, up = 0, rig, handle = 0, cam = 0, drop = 0, rim }: Side) {
  const hip = -(47.5 - bend * 6) - up
  const leg = (a: number, side: number) => {
    const fx = Math.sin(a) * stride + side * apart, fy = -2 - (stride ? Math.max(0, Math.cos(a) * (back ? -1 : 1)) * 5 : 0)
    const d = Math.min(2 * LEG - 0.1, Math.hypot(fx, fy - hip)), h = Math.sqrt(LEG * LEG - (d / 2) ** 2)
    const kx = fx / 2 + ((fy - hip) / d) * h, ky = (hip + fy) / 2 - (fx / d) * h
    return `M0 ${hip}L${kx} ${ky}L${fx} ${fy}h7`
  }
  const sh = hip - 27, swing = Math.sin(t) * (stride ? 9 : 2)
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o} fill="none" stroke={f} strokeLinecap="round" strokeLinejoin="round">
      <path d={leg(t + Math.PI, -1)} strokeWidth="7" /><path d={leg(t, 1)} strokeWidth="7" />
      <path d={`M0 ${hip}L2 ${sh + 2}`} strokeWidth="13" /><circle cx="5" cy={sh - 14} r="7.5" fill={f} stroke="none" />
      {rig ? (
        <>
          <g transform={`translate(25 ${hip - 16 + drop}) rotate(${handle})`}>
            <path d="M0 9V-10" stroke="#c9d3db" strokeWidth="4.5" /><path d="M0 -10Q-9 -12 -8 -20" stroke="#8794a0" strokeWidth="3" />
            <g transform={`translate(0 -19) rotate(${cam - handle})`} stroke={EDGE} strokeWidth="1"><rect x="-8" y="-6.500" width="15" height="13" rx="2" fill={C1} /><rect x="-4" y="-9.500" width="7" height="4" rx="1" fill={C1} /><rect x="7" y="-4.500" width="10" height="9" rx="1" fill={C3} />{rim && <path d="M17 -4V4" stroke={rim} strokeWidth="2" />}</g>
          </g>
          <path d={`M3 ${sh + 3}L9 ${sh + 18 + drop / 2}L24 ${hip - 12 + drop}`} strokeWidth="5.500" />
        </>
      ) : <path d={`M2 ${sh + 3}L${4 + swing} ${sh + 16}L${9 + swing * 1.6} ${sh + 27}M2 ${sh + 3}L${2 - swing} ${sh + 16}L${6 - swing * 1.6} ${sh + 27}`} strokeWidth="5" />}
    </g>
  )
}

/** Someone from above. `body` and `aim` are degrees clockwise from facing right. `aim` is where the camera points. */
export const TopFigure = ({ x, y, k = 1, body = 0, aim = 0, rig, f = INK, o = 1, feet }: { x: number; y: number; k?: number; body?: number; aim?: number; rig?: boolean; f?: string; o?: number; feet?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
    {feet !== undefined && <g transform={`rotate(${feet})`} fill="#f5e6cf" stroke={EDGE}><ellipse cx="9" cy="-7" rx="9" ry="4" /><ellipse cx="9" cy="7" rx="9" ry="4" /></g>}
    {rig && <g transform={`rotate(${aim})`}><path d="M2 -11L21 -3M2 11L21 3" stroke={f} strokeWidth="5" strokeLinecap="round" /><rect x="18" y="-8" width="11" height="16" rx="2" fill={C1} stroke="#dbe3ea" /><rect x="29" y="-4.500" width="10" height="9" rx="1" fill={C3} stroke="#dbe3ea" /></g>}
    <ellipse rx="7.500" ry="15" transform={`rotate(${body})`} fill={f} /><circle r="7" fill={f} stroke="#ffffff" strokeOpacity=".35" />
  </g>
)
