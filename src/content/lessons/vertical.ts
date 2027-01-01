import type { Lesson } from '../types'
import { pfMode, pressM, shotSettings } from './shared'

export const vertical: Lesson = {
  id: 'vertical',
  endResult: 'The R5 stands on its side, balanced, and films a tall picture that fills a phone.',
  when: [{ title: 'Reels and stories', pic: 'k/onphone' }, { title: 'One person, full height', pic: 'k/giant' }, { title: 'Tall places', pic: 's/top' }],
  uses: ['Social'],
  mode: pfMode('The same as in a wide frame: pan follows you, tilt and roll stay stable.'),
  setup: [
    { title: 'Power off first', text: 'Close the motor locks before you take the camera off.', status: 'starting' },
    { title: 'Always rebalance', text: 'Every axis needs balancing again when you change between wide and tall.', status: 'confirmed', source: 'Manual p. 15, 21' },
    { title: 'Same order?', text: 'The manual shows vertical balancing only as a video. Try the usual order: tilt, roll, pan.', status: 'starting', source: 'Manual p. 21' },
    pressM('PF'),
  ],
  settings: [
    ...shotSettings('24-35mm', 'Tall frames feel narrow, so start wide', 'Set for the face'),
    { label: 'In the edit', value: '9:16', note: 'If the clip lies on its side, rotate it there', status: 'starting' },
  ],
  steps: [
    { title: 'Take the base off', text: 'Loosen the knob on the mounting base, press the safety lock and lift the camera out with its base.', pic: 'k/v-off', source: 'Manual p. 13' },
    { title: 'Turn it 90 degrees', text: 'Turn camera and base together, so the base stands upright beside the camera.', pic: 'k/v-turn', source: 'Manual p. 13' },
    { title: 'Slide it in', text: 'Lower the base into the slot until it clicks, then tighten the knob. Tug gently to check.', pic: 'k/v-on', source: 'Manual p. 13' },
    { title: 'Balance again', text: 'Unlock one axis at a time. Save the numbers in their own profile, marked Vertical.', pic: 'k/v-balance', source: 'Manual p. 21' },
    { title: 'Build it tall', text: 'Stack the picture: ground, person, sky. Keep the top and bottom free of anything important.', pic: 'k/v-frame' },
  ],
  keySteps: ['Base off, turn 90°, click in', 'Balance all three axes again', 'Keep top and bottom clear'],
  mistakes: [
    { sign: 'The gimbal vibrates or sags', fix: 'It still has the wide balance. Power off and balance again.', pic: 'k/v-sag', source: 'Manual p. 15, 21' },
    { sign: 'Buttons cover the face', fix: 'Apps put text at the top and bottom. Keep the face in the middle.', pic: 'k/v-ui' },
  ],
  practice: {
    task: 'Change from wide to tall, balance, then film one push in and one tilt reveal. Change back again.',
    pass: ['You heard the click', 'The camera stayed still with the motors off', 'You saved a Vertical profile with your numbers'],
  },
  demo: 'shot',
  link: { label: 'Save a Vertical profile', href: '#/balance' },
  badge: 'Stand Tall',
}
