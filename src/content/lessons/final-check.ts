import type { Lesson } from '../types'
import { readyToShoot } from './shared'

export const finalCheck: Lesson = {
  id: 'final-check',
  endResult: 'The gimbal starts quietly, holds the camera level and shows three green bars.',
  resultPic: 'd/check-result',
  when: [{ title: 'Before every shoot', pic: 'final-check' }, { title: 'After a change', pic: 'b/lens-change' }, { title: 'When it shakes', pic: 'b/shake' }],
  uses: [],
  mode: {
    name: 'Power on, last', short: 'ON',
    why: { text: 'Only once the camera is balanced and tilt, roll and pan are all unlocked.', status: 'confirmed', source: 'Manual p. 26' },
  },
  setup: [
    { title: 'Room to move', text: 'The arms must turn freely. Keep hands, cables and straps clear.', status: 'confirmed', source: 'Manual p. 70' },
    { title: 'Camera mounted', text: 'Never start it empty. The motors can shake or be damaged.', status: 'confirmed', source: 'Manual p. 70' },
  ],
  settings: readyToShoot,
  steps: [
    { title: 'Open all three locks', text: 'Say it out loud: tilt, roll, pan, open.', pic: 'd/three-open', source: 'Manual p. 26' },
    { title: 'Hold power', text: 'Press and hold the power button for 3 seconds.', pic: 'd/hold-power', source: 'Manual p. 26' },
    { title: 'Read M. Balance', text: 'Green is balanced. Yellow is slightly off. Red means balance that axis again.', pic: 'd/bars', source: 'Manual p. 44' },
    { title: 'Listen and feel', text: 'Shaking or motor noise? Stand it on a hard, flat surface. Open M. Strength and tap Auto Calibration.', pic: 'd/auto', source: 'Manual p. 26-27' },
    { title: 'Check the horizon', text: 'Still tilted? With the gimbal standing level, press M five times for level calibration. One beep means done.', pic: 'd/horizon', source: 'Manual p. 27-28' },
  ],
  mistakes: [
    { sign: 'It shakes when it starts', fix: 'Check the balance first, then run Auto Calibration. It cannot repair a bad balance.', pic: 'd/shake', source: 'Manual p. 26' },
    { sign: 'You hear two beeps', fix: 'Calibration failed and it went to standby. Press power twice, then repeat on a steadier surface.', pic: 'b/beeps', source: 'Manual p. 28' },
    { sign: 'One bar is red', fix: 'Power off. Balance that axis again.', pic: 'd/red-bar', source: 'Manual p. 44' },
    { sign: 'You touched it during calibration', fix: 'Hands off until it beeps, or start again.', pic: 'b/hands-off', source: 'Manual p. 26' },
  ],
  practice: {
    task: 'Go from balanced to powered on, then off again. Do it three times without the app.',
    pass: ['All three locks were open every time', 'All three bars were green', 'It started without shaking or noise'],
  },
  link: { label: 'Save my balance numbers', href: '#/balance' },
  badge: 'Green Light',
}
