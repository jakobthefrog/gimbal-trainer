import type { Lesson } from '../types'
import { powerOff, readyToShoot } from './shared'

export const balanceRoll: Lesson = {
  id: 'balance-roll',
  endResult: 'Let go, and the camera stays level instead of rolling to one side.',
  resultPic: 'd/roll-result',
  when: [{ title: 'Second, after tilt', pic: 'b/order' }, { title: 'New lens or filter', pic: 'b/lens-change' }, { title: 'Turning vertical', pic: 'b/vertical' }],
  uses: [],
  mode: powerOff('Motors stay off. Tilt is already balanced and locked.', 'Manual p. 23, 26'),
  setup: [
    { title: 'Tilt done and locked', text: 'Roll only makes sense once tilt is balanced.', status: 'confirmed', source: 'Manual p. 21, 23' },
    { title: 'Stand behind it', text: 'You need to see clearly which side drops.', status: 'starting' },
  ],
  settings: readyToShoot,
  steps: [
    { title: 'Unlock roll', text: 'Hold the camera level, open the roll lock and let go slowly.', pic: 'd/roll-unlock', source: 'Manual p. 24' },
    { title: 'See which side drops', text: 'It rolls toward the heavy side.', pic: 'd/roll-fall', source: 'Manual p. 24' },
    { title: 'Slide the other way', text: 'Open the roll lever. Rolls left: move the camera right. Rolls right: move it left. Small moves.', pic: 'd/roll-slide', source: 'Manual p. 24' },
    { title: 'Lock it in', text: 'When it stays level, tighten the roll lever, then lock roll.', pic: 'd/roll-done', source: 'Manual p. 24' },
  ],
  mistakes: [
    { sign: 'It seems balanced, but the lever is closed', fix: 'Friction can fool you. Tip the camera a little each way and see if it stays.', pic: 'd/roll-tip' },
    { sign: 'It shifts as you tighten', fix: 'Hold the arm still while you close the lever, then test once more.', pic: 'd/roll-slip' },
  ],
  practice: {
    task: 'Balance roll, slide the arm out of place, then balance it again. Do it three times.',
    pass: ['The camera stays level when you let go', 'It stays when you tip it slightly to either side', 'Tightening the lever did not change anything'],
  },
  demo: 'balance-roll',
  photoNeeded: 'A straight-on close-up of the roll scale. A review mentions one with a 3.1 mark, but the manual does not show it or its unit.',
  link: { label: 'Write down my roll number', href: '#/balance' },
  badge: 'Level Head',
}
