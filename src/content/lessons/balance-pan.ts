import type { Lesson } from '../types'
import { powerOff, readyToShoot } from './shared'

export const balancePan: Lesson = {
  id: 'balance-pan',
  endResult: 'Lean the handle forward, and the camera keeps pointing the same way.',
  resultPic: 'd/pan-result',
  when: [{ title: 'Last, after roll', pic: 'b/order' }, { title: 'New lens or filter', pic: 'b/lens-change' }, { title: 'The shot drifts', pic: 'b/drift' }],
  uses: [],
  mode: powerOff('Motors stay off. Tilt and roll are balanced and locked.', 'Manual p. 23-24, 26'),
  setup: [
    { title: 'Tilt and roll locked', text: 'Only pan should move now.', status: 'confirmed', source: 'Manual p. 23-24' },
    { title: 'Pick it up', text: 'You hold the handle for this one. Stand where nothing can knock the camera.', status: 'confirmed', source: 'Manual p. 25' },
  ],
  settings: readyToShoot,
  steps: [
    { title: 'Unlock pan', text: 'Hold the handle firmly and open the pan lock.', pic: 'd/pan-unlock', source: 'Manual p. 25' },
    { title: 'Lean the handle forward', text: 'Turn the pan arm until it runs parallel to your body. The camera then points across you, not away from you.', pic: 'd/pan-lean', source: 'Manual p. 25' },
    { title: 'Watch the lens', text: 'If the weight is off, the heavy side swings away from you, down the slope.', pic: 'd/pan-swing', source: 'Manual p. 25, reworded' },
    { title: 'Slide the other way', text: 'Open the pan lever and slide the arm away from the heavy side. Small moves.', pic: 'd/pan-slide', source: 'Manual p. 25, reworded' },
    { title: 'Turn and check', text: 'Lean the handle and turn the camera. If it stays wherever you stop, lock the pan lever.', pic: 'd/pan-done', source: 'Manual p. 25' },
  ],
  mistakes: [
    { sign: 'It never moves, so it must be balanced', fix: 'An upright handle hides a bad pan balance. Lean it forward.', pic: 'd/pan-upright', source: 'Manual p. 25' },
    { sign: 'Your arm gets tired', fix: 'Rest, then go on. The R5 on a leaning handle is heavy, and a shaky hand gives a false reading.', pic: 'd/pan-tired' },
  ],
  practice: {
    task: 'Balance pan, slide the arm out of place, then balance it again. Do it three times.',
    pass: ['The lens holds its direction with the handle leaning', 'It holds in at least three different directions', 'The pan lever is locked at the end'],
  },
  demo: 'balance-pan',
  photoNeeded: 'A close-up of the numbers on the pan arm, if there are any. The manual does not show a scale.',
  link: { label: 'Write down my pan number', href: '#/balance' },
  badge: 'True Heading',
}
