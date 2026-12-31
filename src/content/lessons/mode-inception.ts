import type { Lesson } from '../types'
import { practiceSettings, ready } from './shared'

export const modeInception: Lesson = {
  id: 'mode-inception',
  endResult: 'The whole picture spins around its centre while you move toward the subject.',
  resultPic: 'm/icp-result',
  when: [{ title: 'A dream or a shock', pic: 'inception-roll' }, { title: 'Tunnels and corridors', pic: 'mode-inception' }, { title: 'Join two scenes', pic: 'whip-pan' }],
  uses: [],
  mode: { name: 'Inception', short: 'ICP', why: { text: 'You hold the gimbal level, like a torch. The pan motor can then spin the camera without end, while tilt and roll stay locked.', status: 'confirmed', source: 'Manual p. 49' } },
  setup: [
    ready,
    { title: 'M three times', text: 'Quick presses switch to Inception.', status: 'confirmed', source: 'Manual p. 33' },
    { title: 'Starting the spin', text: 'The manual does not say if it starts by itself. If it does not, push the joystick left or right.', status: 'unverified' },
    { title: 'Both hands, short takes', text: 'All the weight now hangs out in front of you.', status: 'starting' },
  ],
  settings: practiceSettings('24mm', 'Wide makes the spin feel bigger'),
  steps: [
    { title: 'Hold it like a torch', text: 'Handle level, lens pointing the same way as the handle.', pic: 'm/icp-hold', source: 'Manual p. 49' },
    { title: 'M, three times', text: 'Quick presses, until the screen changes to Inception.', pic: 'm/pick-icp', source: 'Manual p. 33' },
    { title: 'Aim the centre', text: 'Put the subject exactly in the middle. That is the point everything turns around.', pic: 'm/icp-centre' },
    { title: 'Spin and walk', text: 'Start the spin, then walk slowly and straight ahead.', pic: 'm/icp-spin', source: 'Manual p. 49' },
  ],
  mistakes: [
    { sign: 'The subject circles in the frame', fix: 'It is not in the centre. Aim the handle straight at it.', pic: 'm/icp-off' },
    { sign: 'The mode changes, but not to Inception', fix: 'Your presses were too slow. One press only goes to the next mode.', pic: 'm/press-slow', source: 'Manual p. 33' },
  ],
  practice: {
    task: 'Aim down a corridor at a door. Film one slow spin while you walk 3 metres. Do it five times.',
    pass: ['The door stayed in the middle', 'The spin had one steady speed', 'You know how the spin starts and stops on your gimbal'],
  },
  demo: 'inception',
  badge: 'World Turner',
}
