import type { Lesson } from '../types'
import { practiceSettings, pressM, ready } from './shared'

export const modePtf: Lesson = {
  id: 'mode-ptf',
  endResult: 'The camera looks up, down and around with your hands, and the horizon never leans.',
  resultPic: 'm/ptf-result',
  when: [{ title: 'Reveal something tall', pic: 'tilt-reveal' }, { title: 'Rise or sink', pic: 'rise-descend' }, { title: 'Move diagonally', pic: 'matched-movement' }],
  uses: [],
  mode: { name: 'Pan and Tilt Follow', short: 'PTF', why: { text: 'Pan and tilt follow your hands. Only roll stays stable.', status: 'confirmed', source: 'Manual p. 48' } },
  setup: [ready, pressM('PTF'), { title: 'Slow and Smooth', text: 'Follow speed Slow, response Smooth. Your walking bounce can now reach the tilt.', status: 'starting' }],
  settings: practiceSettings('24-35mm', 'Wide gives a tall subject room'),
  steps: [
    { title: 'Choose PTF', text: 'Press M until the screen says PTF.', pic: 'm/pick-ptf', source: 'Manual p. 33' },
    { title: 'Recentre', text: 'Trigger twice, with the handle upright.', pic: 'm/recentre', source: 'Manual p. 33' },
    { title: 'Lean back to look up', text: 'Bring the top of the handle toward you. The lens rises after it.', pic: 'm/ptf-up', source: 'Manual p. 48' },
    { title: 'Lean forward to look down', text: 'Push the top of the handle away from you.', pic: 'm/ptf-down', source: 'Manual p. 48' },
    { title: 'Join the two', text: 'Turn and lean in one slow move, from low on one side to high on the other.', pic: 'm/ptf-diag' },
  ],
  mistakes: [
    { sign: 'The frame nods as you walk', fix: 'Your hands are tilting the handle. Go back to PF unless the shot needs tilt.', pic: 'm/ptf-nod' },
    { sign: 'The move starts with a jerk', fix: 'Start the lean more slowly and let the camera catch up.', pic: 'm/jerk' },
  ],
  practice: {
    task: 'Find a door. Start on the handle and end on the top corner in one slow diagonal move. Do it five times.',
    pass: ['The horizon stayed level', 'Pan and tilt started and stopped together', 'Three takes in a row ended on the corner'],
  },
  demo: 'mode-PTF',
  badge: 'Up and Around',
}
