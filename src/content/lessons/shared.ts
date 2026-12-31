import type { Lesson, Setting } from '../types'

/** Used by lessons where the gimbal stays off. */
export const powerOff = (text: string, source: string): Lesson['mode'] => ({ name: 'Power off', short: 'OFF', why: { text, status: 'confirmed', source } })

/** The camera must weigh the same when you balance as when you shoot. */
export const readyToShoot: Setting[] = [
  { label: 'Power', value: 'On', note: 'Before you balance', status: 'confirmed', source: 'Manual p. 21' },
  { label: 'Focal length', value: 'Your usual', note: 'Set it now, then leave it', status: 'confirmed', source: 'Manual p. 21' },
  { label: 'Battery and card', value: 'In', note: 'Balance with the weight you will shoot with', status: 'starting' },
  { label: 'Lens cap', value: 'Off', note: 'Filter on, if you will use one', status: 'starting' },
]
