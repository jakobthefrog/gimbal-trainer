import type { Lesson } from '../types'
import { powerOff, readyToShoot } from './shared'

export const balanceTilt: Lesson = {
  id: 'balance-tilt',
  endResult: 'Let go, and the camera stays where you left it: lens up, or lens forward.',
  resultPic: 'd/tilt-result',
  when: [{ title: 'First, every time', pic: 'b/order' }, { title: 'New lens or filter', pic: 'b/lens-change' }, { title: 'Turning vertical', pic: 'b/vertical' }],
  uses: [],
  mode: powerOff('Balance with the motors off. Tilt always comes first, then roll, then pan.', 'Manual p. 21, 26'),
  setup: [
    { title: 'Only tilt open', text: 'Keep roll and pan locked, so just one thing moves.', status: 'starting' },
    { title: 'One hand ready', text: 'Hold the camera until you know which way it falls.', status: 'starting' },
  ],
  settings: readyToShoot,
  steps: [
    { title: 'Point the lens up', text: 'Unlock tilt, turn the lens to the sky and see if the camera falls left or right.', pic: 'd/tilt-up', source: 'Manual p. 22' },
    { title: 'Slide the base', text: 'Loosen the base knob. Move the camera away from the side it falls to. Tighten when it stays up.', pic: 'd/tilt-base', source: 'Manual p. 22' },
    { title: 'Point the lens forward', text: 'Now see if the lens drops or rises.', pic: 'd/tilt-forward', source: 'Manual p. 23' },
    { title: 'Move it back or forward', text: 'Open the upper lever and slide the plate for big changes. Lens drops: fine-tuning knob clockwise. Lens rises: counterclockwise.', pic: 'd/tilt-fine', source: 'Manual p. 23' },
    { title: 'Lock it in', text: 'When it stays level by itself, lock the upper lever, then lock tilt.', pic: 'd/tilt-done', source: 'Manual p. 23' },
  ],
  mistakes: [
    { sign: 'Level forward, but it falls with the lens up', fix: 'You skipped the first half. Start again with the lens up.', pic: 'd/tilt-half', source: 'Manual p. 22' },
    { sign: 'It was balanced, then you zoomed', fix: 'The lens grew and moved the weight. Balance at the focal length you will use.', pic: 'd/tilt-zoomed', source: 'Manual p. 21' },
  ],
  practice: {
    task: 'Balance tilt, slide the plate well out of place, then balance it again. Do it three times.',
    pass: ['The camera stays with the lens up', 'The camera stays with the lens forward', 'You picked the right direction first time, twice in a row'],
  },
  demo: 'balance-tilt',
  photoNeeded: 'A close-up of the numbers for tilt, if there are any. The manual does not show a scale, so this lesson does not promise one.',
  link: { label: 'Write down my tilt numbers', href: '#/balance' },
  badge: 'Steady Nod',
}
