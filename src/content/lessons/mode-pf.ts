import type { Lesson } from '../types'
import { practiceSettings, pressM, ready } from './shared'

export const modePf: Lesson = {
  id: 'mode-pf',
  endResult: 'You turn and the camera swings smoothly after you, while the horizon and the height of the frame stay put.',
  resultPic: 'm/pf-result',
  when: [{ title: 'Walk toward something', pic: 'push-in' }, { title: 'Pan a landscape', pic: 'pan' }, { title: 'Follow someone', pic: 'follow' }],
  uses: [],
  mode: { name: 'Pan Follow', short: 'PF', why: { text: 'Pan follows your hands. Tilt and roll stay stable. Start here for most shots.', status: 'confirmed', source: 'Manual p. 48' } },
  setup: [
    ready, pressM('PF'),
    { title: 'Smooth or Tight', text: 'Two responses to choose from on the touchscreen. Start with Smooth, then compare.', status: 'starting', source: 'Manual p. 44' },
    { title: 'Follow speed', text: 'Slow, Medium, Fast or Custom. Start with Slow.', status: 'starting', source: 'Manual p. 44' },
  ],
  settings: practiceSettings('35mm', 'Balance at this length, then leave it'),
  steps: [
    { title: 'Choose PF', text: 'Press M until the screen says PF.', pic: 'm/pick-pf', source: 'Manual p. 33' },
    { title: 'Recentre', text: 'Trigger twice. The camera faces where the handle faces.', pic: 'm/recentre', source: 'Manual p. 33' },
    { title: 'Turn from your hips', text: 'Keep the handle in front of your chest and turn your whole body slowly.', pic: 'm/pf-turn' },
    { title: 'Now rock the handle', text: 'Lean it forward and back a little. The lens stays level.', pic: 'm/pf-still', source: 'Manual p. 48' },
    { title: 'Stop, then wait', text: 'The camera arrives a moment after you. Hold still until it has settled.', pic: 'm/pf-settle' },
  ],
  mistakes: [
    { sign: 'The pan starts with a jerk', fix: 'You turned your wrists. Turn your body, and start slower.', pic: 'm/jerk' },
    { sign: 'The lens will not look up', fix: 'PF keeps tilt level. Use the joystick, or change to PTF.', pic: 'm/pf-lookup', source: 'Manual p. 34, 48' },
  ],
  practice: {
    task: 'Stand in the middle of a room. Pan from one corner to the next in about 5 seconds. Do it five times.',
    pass: ['The horizon stayed level in every take', 'You could not see a jerk at the start', 'Each pan ended on the corner without a correction'],
  },
  demo: 'mode-PF',
  badge: 'Smooth Swing',
}
