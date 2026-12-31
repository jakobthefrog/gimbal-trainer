/** Which axes follow the handle in each mode. From the manual p. 48-49, text and drawings. */
export type Axis = 'pan' | 'tilt' | 'roll'
export const AXIS_NAMES: { id: Axis; name: string }[] = [{ id: 'pan', name: 'Pan' }, { id: 'tilt', name: 'Tilt' }, { id: 'roll', name: 'Roll' }]

export const MODES = {
  PF: { name: 'Pan Follow', follows: ['pan'] },
  PTF: { name: 'Pan and Tilt Follow', follows: ['pan', 'tilt'] },
  POV: { name: 'POV', follows: ['pan', 'tilt', 'roll'] },
  L: { name: 'All Lock', follows: [] },
  S: { name: 'Sport', follows: ['pan', 'tilt', 'roll'] },
} satisfies Record<string, { name: string; follows: Axis[] }>
export type ModeId = keyof typeof MODES
export const followsIn = (m: ModeId, a: Axis) => (MODES[m].follows as Axis[]).includes(a)
