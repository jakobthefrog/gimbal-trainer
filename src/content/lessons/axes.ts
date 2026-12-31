import type { Lesson } from '../types'
import { powerOff } from './shared'

export const axes: Lesson = {
  id: 'axes',
  endResult: 'You can watch a shot and say which axis is moving: tilt, roll or pan.',
  resultPic: 'd/axes-result',
  when: [{ title: 'Choose a mode', pic: 'mode-choice' }, { title: 'Balance in order', pic: 'b/order' }, { title: 'Fix a crooked shot', pic: 'b/horizon' }],
  uses: [],
  mode: powerOff('You move each axis by hand here. Running the motors without a camera can damage them.', 'Manual p. 70'),
  setup: [
    { title: 'Pan: no limit', text: 'The pan motor can turn all the way round, again and again.', status: 'confirmed', source: 'Manual p. 67' },
    { title: 'Roll: 45° each way', text: 'The range the roll motor works in.', status: 'confirmed', source: 'Manual p. 67' },
    { title: 'Tilt: range unclear', text: 'The manual and a review give different limits. Stop when you feel resistance.', status: 'unverified', source: 'Manual p. 67, Fstoppers' },
  ],
  settings: [{ label: 'Camera', value: 'Optional', note: 'If the R5 is mounted, keep a hand on it when you open a lock', status: 'starting' }],
  steps: [
    { title: 'Tilt: up and down', text: 'Open the tilt lock. Nod the camera as if saying yes. Close the lock.', pic: 'd/tilt-move', source: 'Manual p. 3, 47' },
    { title: 'Roll: lean', text: 'Open the roll lock. Lean the camera like a head on a shoulder. Close the lock.', pic: 'd/roll-move', source: 'Manual p. 2, 47' },
    { title: 'Pan: left and right', text: 'Open the pan lock. Turn the camera as if saying no. Close the lock.', pic: 'd/pan-move', source: 'Manual p. 3, 47' },
  ],
  mistakes: [
    { sign: 'Calling tilt "pan"', fix: 'Tilt changes how much sky you see. Pan changes which wall you see.', pic: 'd/tilt-pan' },
    { sign: 'The camera drops suddenly', fix: 'Hold it before you open a lock.', pic: 'd/drop' },
  ],
  practice: {
    task: 'Watch any film scene for two minutes. Each time the camera turns, say tilt, roll or pan.',
    pass: ['You named five moves without checking', 'You showed all three axes by hand on the gimbal', 'You closed each lock before opening the next'],
  },
  demo: 'axes',
  badge: 'Three Ways to Turn',
}
