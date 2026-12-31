import type { Lesson } from '../types'
import { powerOff } from './shared'

export const folding: Lesson = {
  id: 'folding',
  endResult: 'The gimbal goes from bag to standing ready, and back again, without forcing anything.',
  resultPic: 'd/fold-result',
  when: [{ title: 'Arriving', pic: 'b/tripod' }, { title: 'Moving on', pic: 'b/bag' }, { title: 'Storing it', pic: 'b/shelf' }],
  uses: [],
  mode: powerOff('Unfold, mount and balance first. Power comes last.', 'Manual p. 26'),
  setup: [
    { title: 'Flat and calm', text: 'Use the tripod on a flat surface, out of the wind. It can tip over.', status: 'confirmed', source: 'Manual p. 70' },
    { title: 'Mind the magnets', text: 'Keep it away from bank cards, hard drives and pacemakers.', status: 'confirmed', source: 'Manual p. 70' },
    { title: 'Folding back up', text: 'The manual does not describe it. Reverse the steps, and stop if anything resists.', status: 'unverified' },
    { title: 'If it will not fold flat', text: 'A reviewer could only fold it fully with the roll arm at about 3.1 or less on its scale.', status: 'unverified', source: 'Fstoppers' },
  ],
  settings: [{ label: 'Camera', value: 'Off the gimbal', note: 'Take it off before you fold, put it on after you unfold', status: 'starting' }],
  steps: [
    { title: 'Stand it up', text: 'Screw the tripod into the handle, open the legs and set it down.', pic: 'd/tripod', source: 'Manual p. 8' },
    { title: 'Open two locks', text: 'It comes packed with the locks closed. Slide tilt and roll down to open.', pic: 'd/two-open', source: 'Manual p. 8' },
    { title: 'Swing the arms up', text: 'Turn both until the tilt arm stands upright beside where the camera goes.', pic: 'd/unfold', source: 'Manual p. 8' },
    { title: 'Close the locks', text: 'Lock tilt and roll so nothing moves while you mount the camera.', pic: 'd/two-closed', source: 'Manual p. 8' },
    { title: 'Fit the mounting base', text: 'Loosen its knob, press the safety lock, slide it into the gimbal and tighten the knob.', pic: 'd/base-in', source: 'Manual p. 9' },
  ],
  mistakes: [
    { sign: 'An arm will not turn', fix: 'Its lock is still closed. Open it, never force it.', pic: 'd/fold-stuck' },
    { sign: 'The base wobbles', fix: 'Slide it fully in, then tighten the knob.', pic: 'd/base-loose', source: 'Manual p. 9' },
  ],
  practice: {
    task: 'Unfold it from the bag and fold it back, three times. Go slowly. Smooth matters more than fast.',
    pass: ['You never had to force an arm', 'The base sat firmly with its knob tight', 'Your last round needed no help from the app'],
  },
  badge: 'Ready to Stand',
}
