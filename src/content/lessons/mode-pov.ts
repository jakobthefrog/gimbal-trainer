import type { Lesson } from '../types'
import { practiceSettings, pressM, ready } from './shared'

export const modePov: Lesson = {
  id: 'mode-pov',
  endResult: 'The picture turns, nods and leans with your hands, like seeing through someone\'s eyes.',
  resultPic: 'm/pov-result',
  when: [{ title: 'Action', pic: 'mode-sport' }, { title: 'Through their eyes', pic: 'one-take' }, { title: 'Lean into a turn', pic: 'orbit' }],
  uses: [],
  mode: { name: 'POV', short: 'POV', why: { text: 'Pan, tilt and roll all follow your hands, so the horizon can lean.', status: 'confirmed', source: 'Manual p. 48' } },
  setup: [
    ready, pressM('POV'),
    { title: 'Roll: 45° each way', text: 'The range the roll motor works in. A small lean is usually plenty.', status: 'confirmed', source: 'Manual p. 67' },
  ],
  settings: practiceSettings('24mm', 'Wide feels closest to being there'),
  steps: [
    { title: 'Choose POV', text: 'Press M until the screen says POV.', pic: 'm/pick-pov', source: 'Manual p. 33' },
    { title: 'Recentre', text: 'Trigger twice, with the handle upright, so you start level.', pic: 'm/recentre', source: 'Manual p. 33' },
    { title: 'Lean into the move', text: 'Tip the handle sideways as you turn a corner. The horizon leans with it.', pic: 'm/pov-roll', source: 'Manual p. 48' },
    { title: 'Come back to level', text: 'Bring the handle upright before the move ends.', pic: 'm/pov-level' },
  ],
  mistakes: [
    { sign: 'The horizon is crooked the whole time', fix: 'You hold the handle at an angle. Stand it upright and recentre.', pic: 'm/pov-crooked' },
    { sign: 'A calm shot feels nervous', fix: 'POV shows every hand movement. Use PF for calm shots.', pic: 'm/pov-calm' },
  ],
  practice: {
    task: 'Walk around a table and lean slightly into each corner. Finish level. Do it three times.',
    pass: ['The lean looked like a choice, not a mistake', 'Every take started and ended level', 'You felt no jerk when the lean began'],
  },
  demo: 'mode-POV',
  badge: 'Through Your Eyes',
}
