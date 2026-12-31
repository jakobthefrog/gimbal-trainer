import type { Lesson } from '../types'
import { practiceSettings, ready } from './shared'

export const modeChoice: Lesson = {
  id: 'mode-choice',
  endResult: 'You picture the shot, name the mode, and set it before you raise the camera.',
  resultPic: 'm/choice-result',
  when: [{ title: 'Before every shot', pic: 'sequence' }, { title: 'A shot looks wrong', pic: 'b/search' }, { title: 'Plan a sequence', pic: 'one-take' }],
  uses: [],
  mode: { name: 'Start with PF', short: 'PF', why: { text: 'Ask one question: what should the camera do when my hands move? Change mode only when PF gives the wrong answer.', status: 'starting' } },
  setup: [
    ready,
    { title: 'M: next mode', text: 'One press moves on to the next mode. The touchscreen picks one directly.', status: 'confirmed', source: 'Manual p. 33, 44' },
    { title: 'Trigger: for a moment', text: 'Hold for Sport. Tap, then hold, for All Lock.', status: 'confirmed', source: 'Manual p. 33' },
    { title: 'Lost? Trigger twice', text: 'Recentres the camera in front of you.', status: 'confirmed', source: 'Manual p. 33' },
  ],
  settings: practiceSettings('24-35mm', 'The same for every mode, so you compare fairly'),
  steps: [
    { title: 'Only turning? PF', text: 'Walking shots, pans and following someone.', pic: 'm/choice-default', source: 'Manual p. 48' },
    { title: 'Looking up or down? PTF', text: 'Tall subjects, reveals and diagonal moves.', pic: 'm/choice-tilt', source: 'Manual p. 48' },
    { title: 'Should it lean? POV', text: 'Action, and seeing through someone\'s eyes.', pic: 'm/choice-roll', source: 'Manual p. 48' },
    { title: 'No turning at all? All Lock', text: 'Still frames, straight slides and timelapse.', pic: 'm/choice-lock', source: 'Manual p. 33, 49' },
    { title: 'Fast, or spinning?', text: 'Sport for quick subjects. Inception for a spin.', pic: 'm/choice-special', source: 'Manual p. 49' },
  ],
  mistakes: [
    { sign: 'The take jumps in the middle', fix: 'You changed mode while recording. Choose first, then record.', pic: 'm/choice-switch' },
    { sign: 'The camera ignores your hands', fix: 'That axis does not follow in this mode. Look at the letters on the screen.', pic: 'm/choice-wrong', source: 'Manual p. 42' },
  ],
  practice: {
    task: 'Film the same walk past a chair in PF, PTF, POV and All Lock. Watch the four clips and name each mode.',
    pass: ['You named all four without checking', 'You can say which one suits the chair best, and why', 'You set each mode without opening this lesson'],
  },
  demo: 'mode-all',
  link: { label: 'Use PF in your first shot', href: '#/learn/push-in' },
  badge: 'Right Tool',
}
