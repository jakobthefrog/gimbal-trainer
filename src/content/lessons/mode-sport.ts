import type { Lesson } from '../types'
import { ready } from './shared'

export const modeSport: Lesson = {
  id: 'mode-sport',
  endResult: 'Something fast crosses in front of you, and the camera keeps up without leaving it behind.',
  resultPic: 'm/sport-result',
  when: [{ title: 'Runners and bikes', pic: 'mode-sport' }, { title: 'Sudden turns', pic: 'matched-movement' }, { title: 'Whip pans', pic: 'whip-pan' }],
  uses: [],
  mode: { name: 'Sport', short: 'S', why: { text: 'The camera follows your hands faster, so it keeps up with quick subjects. The manual\'s drawing shows all three axes following.', status: 'confirmed', source: 'Manual p. 49' } },
  setup: [
    ready,
    { title: 'Hold the trigger', text: 'Press and hold, without a tap first.', status: 'confirmed', source: 'Manual p. 33' },
    { title: 'Letting go', text: 'It should return to the mode you were in. The manual says this for All Lock, not for Sport.', status: 'unverified', source: 'Manual p. 33' },
    { title: 'Keep the handle upright', text: 'Roll follows too, so a tipped handle can tip the horizon.', status: 'starting' },
  ],
  settings: [
    { label: 'Frame rate', value: '25 fps', note: 'A higher rate if you want slow motion', status: 'starting' },
    { label: 'Shutter', value: '1/50', note: 'Try 1/100 for crisper action', status: 'starting' },
    { label: 'Focal length', value: '24-35mm', note: 'Room for error around the subject', status: 'starting' },
    { label: 'Focus', value: 'Servo AF', note: 'Subject detection on', status: 'starting' },
  ],
  steps: [
    { title: 'Start in PF, centred', text: 'Trigger twice, then point where the subject will appear.', pic: 'm/recentre', source: 'Manual p. 33' },
    { title: 'Hold the trigger', text: 'Press and keep holding just before the action begins.', pic: 'm/sport-hold', source: 'Manual p. 33' },
    { title: 'Turn with the subject', text: 'Match its speed with your whole body. Leave space in front of it.', pic: 'm/sport-fast' },
    { title: 'Slow down, then let go', text: 'Finish the turn gently before you release the trigger.', pic: 'm/release' },
  ],
  mistakes: [
    { sign: 'The picture looks shaky', fix: 'Fast follow also passes on your small movements. Use Sport only while the subject is fast.', pic: 'm/sport-shaky' },
    { sign: 'The camera did not follow at all', fix: 'You tapped before holding. That is All Lock.', pic: 'm/tap-first', source: 'Manual p. 33' },
  ],
  practice: {
    task: 'Ask someone to jog past you, 4 metres away. Film it once in PF and once in Sport. Repeat three times.',
    pass: ['The jogger stayed inside the frame in Sport', 'You can see the difference between the two takes', 'The horizon stayed level'],
  },
  demo: 'mode-S',
  badge: 'Quick Hands',
}
