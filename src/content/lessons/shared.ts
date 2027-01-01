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

/** Every mode lesson starts here. The gimbal is on, so it must be balanced and unlocked. */
export const ready: Lesson['setup'][number] = { title: 'Balanced, all unlocked', text: 'Open all three motor locks before you power on.', status: 'confirmed', source: 'Manual p. 26' }
export const pressM = (short: string): Lesson['setup'][number] => ({ title: 'Press M', text: `Until the screen shows ${short}. You can also pick it on the touchscreen.`, status: 'confirmed', source: 'Manual p. 33, 42-44' })

/** Settings for practising a mode. Enough to judge the movement. */
export const practiceSettings = (focal: string, focalNote: string): Setting[] => [
  { label: 'Frame rate', value: '25 fps', note: 'Your usual', status: 'confirmed' },
  { label: 'Shutter', value: '1/50', note: 'Under 60 Hz lights, test 1/60 if you see flicker', status: 'starting' },
  { label: 'Focal length', value: focal, note: focalNote, status: 'starting' },
  { label: 'Focus', value: 'Servo AF', note: 'Subject detection on', status: 'starting' },
]

/** Section C and later: a shot needs exposure and stabiliser too. `focus` replaces Servo AF when the focus should not move. */
export const shotSettings = (focal: string, focalNote: string, exposure: string, focus?: { value: string; note: string }): Setting[] => [
  ...practiceSettings(focal, focalNote).map((s) => (focus && s.label === 'Focus' ? { ...s, ...focus } : s)),
  { label: 'Exposure', value: 'Manual', note: exposure, status: 'starting' },
  { label: 'Stabiliser', value: 'Test on and off', note: 'It may fight the gimbal', status: 'unverified' },
]
export const pfMode = (text: string): Lesson['mode'] => ({ name: 'Pan Follow', short: 'PF', why: { text, status: 'confirmed', source: 'Manual p. 48' } })
export const slowSmooth: Lesson['setup'][number] = { title: 'Slow and Smooth', text: 'Follow speed Slow, response Smooth, so small wrist turns do not show.', status: 'starting' }
export const recentre: Lesson['setup'][number] = { title: 'Trigger twice', text: 'Recentres the camera. Do it before each take.', status: 'confirmed', source: 'Manual p. 33' }
