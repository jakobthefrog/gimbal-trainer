/** Shared gradients, placed once in the page. Pictures use them as fill="url(#p-name)". Only for shapes with an area, never for straight lines. */
const Lin = ({ id, c, x2 = 0, y2 = 1 }: { id: string; c: [number, string, number?][]; x2?: number; y2?: number }) => (
  <linearGradient id={`p-${id}`} x1="0" y1="0" x2={x2} y2={y2}>{c.map(([o, s, a]) => <stop key={o} offset={o} stopColor={s} stopOpacity={a ?? 1} />)}</linearGradient>
)
const Rad = ({ id, c, cx = 0.5, cy = 0.5, r = 0.5 }: { id: string; c: [number, string, number?][]; cx?: number; cy?: number; r?: number }) => (
  <radialGradient id={`p-${id}`} cx={cx} cy={cy} r={r}>{c.map(([o, s, a]) => <stop key={o} offset={o} stopColor={s} stopOpacity={a ?? 1} />)}</radialGradient>
)

export const Paints = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      {/* Gimbal and camera surfaces */}
      <Lin id="m1" x2={0.6} c={[[0, '#f6f9fb'], [0.55, '#d3dce4'], [1, '#a9b6c1']]} />
      <Lin id="m2" x2={0.6} c={[[0, '#d5dde4'], [0.6, '#a9b5c0'], [1, '#7f8d99']]} />
      <Lin id="m3" x2={0.4} c={[[0, '#a7b3bd'], [1, '#66737f']]} />
      <Lin id="c1" x2={0.3} c={[[0, '#48525c'], [0.35, '#262d34'], [1, '#12161a']]} />
      <Lin id="c2" x2={0.3} c={[[0, '#56616b'], [1, '#262d34']]} />
      <Lin id="glass" x2={1} c={[[0, '#dff0ff'], [0.45, '#7fa9d4'], [1, '#35557c']]} />
      {/* Light on a plain backdrop */}
      <Rad id="spot" cy={0.38} r={0.75} c={[[0, '#ffffff', 0.24], [0.5, '#ffffff', 0.04], [1, '#000000', 0.34]]} />
      <Lin id="shade" c={[[0, '#0b0c0e', 0], [0.45, '#0b0c0e', 0.05], [1, '#0b0c0e', 0.62]]} />
      {/* Skies */}
      <Lin id="dusk" c={[[0, '#1f2f4f'], [0.42, '#6b5f80'], [0.62, '#d98a5e'], [0.75, '#f4c480'], [1, '#f4c480']]} />
      <Lin id="dawn" c={[[0, '#7e9ab0'], [0.5, '#dcbfa4'], [0.7, '#f6dcb4'], [1, '#f6dcb4']]} />
      <Lin id="gold" c={[[0, '#a8652f'], [0.45, '#dd9a4c'], [0.75, '#fbdc9a'], [1, '#fbdc9a']]} />
      <Lin id="night" c={[[0, '#070d1c'], [0.55, '#14284a'], [1, '#2f5a80']]} />
      <Lin id="mist" c={[[0, '#5c7a76'], [0.6, '#b3c4b4'], [1, '#e2e4cf']]} />
      <Lin id="day" c={[[0, '#4f7f9f'], [0.6, '#a9c6cf'], [1, '#e9e6d6']]} />
      {/* Light sources and surfaces */}
      <Rad id="glow" c={[[0, '#fff6da', 1], [0.25, '#ffdf9c', 0.75], [1, '#ffb860', 0]]} />
      <Rad id="cool" c={[[0, '#e4f6ff', 0.95], [0.3, '#7fc4e8', 0.5], [1, '#3d8fc0', 0]]} />
      <Rad id="lamp" cy={0.35} r={0.8} c={[[0, '#fff1c9'], [0.5, '#f0b45e'], [1, '#a85c26']]} />
      <Lin id="water" c={[[0, '#e2a873'], [0.35, '#7d6a80'], [1, '#1c2a44']]} />
      <Lin id="wet" c={[[0, '#2c4f6e'], [0.5, '#16283d'], [1, '#080d17']]} />
      <Lin id="ground" c={[[0, '#5a4a38'], [1, '#1d1814']]} />
      <Lin id="grass" c={[[0, '#8b7a3e'], [1, '#2c2a16']]} />
      <Lin id="moss" c={[[0, '#5d7a4c'], [1, '#182217']]} />
      <Lin id="wall" x2={1} y2={0} c={[[0, '#1a1613'], [1, '#6e4a30']]} />
      <Lin id="wall2" x2={1} y2={0} c={[[0, '#6e4a30'], [1, '#1a1613']]} />
      <Lin id="tower" x2={1} y2={0} c={[[0, '#2d4460'], [0.5, '#16233a'], [1, '#0a1120']]} />
      <Lin id="falls" c={[[0, '#ffffff', 0.95], [0.7, '#dcebee', 0.8], [1, '#ffffff', 0.95]]} />
      <Lin id="table" x2={1} c={[[0, '#c79868'], [1, '#75492a']]} />
    </defs>
  </svg>
)
