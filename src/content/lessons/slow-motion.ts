import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre } from './shared'

const CANON = 'Canon R5 manual, Movie recording quality'

export const slowMotion: Lesson = {
  id: 'slow-motion',
  endResult: 'A short moment stretches to four times its length, and every small movement becomes visible.',
  when: [{ title: 'Water, hair, cloth', pic: 'photo-slow-shutter' }, { title: 'A jump or a run', pic: 'k/peak' }, { title: 'A walk with weight', pic: 's/away' }],
  uses: ['Emotion', 'Detail', 'Movement'],
  mode: pfMode('Tilt and roll stay level. Slow motion also smooths the small bumps that are left.'),
  setup: [
    ready, pressM('PF'), recentre,
    { title: 'Follow speed Medium', text: 'You move faster than in other lessons, so let the gimbal keep up.', status: 'starting', source: 'Manual p. 44' },
  ],
  settings: [
    { label: 'Frame rate', value: '100 fps', note: 'High Frame Rate on. It plays back at a quarter of the speed', status: 'confirmed', source: CANON },
    { label: 'Shutter', value: '1/200', note: 'Double the frame rate. It lets in a quarter of the light of 1/50', status: 'starting' },
    { label: 'Focal length', value: '24-50mm', note: 'Set it before balancing', status: 'starting' },
    { label: 'Focus', value: 'Servo AF', note: 'Subject detection on. Test it at 100 fps', status: 'starting' },
    { label: 'Sound', value: 'None', note: 'The R5 records no sound in High Frame Rate', status: 'confirmed', source: CANON },
    { label: 'Card', value: 'CFexpress', note: '4K at 100 fps cannot be recorded to an SD card', status: 'confirmed', source: CANON },
    { label: 'Stabiliser', value: 'Test on and off', note: 'It may fight the gimbal', status: 'unverified' },
    { label: 'Lights', value: 'Daylight', note: 'LED and fluorescent lamps may flicker', status: 'confirmed', source: CANON },
  ],
  steps: [
    { title: 'Turn it on', text: 'Set High Frame Rate to Enable under Movie rec. quality. The video system must be PAL for 100 fps.', pic: 'k/hfr', source: CANON },
    { title: 'Find more light', text: 'Set the shutter to 1/200, then open the aperture or raise the ISO.', pic: 'k/light' },
    { title: 'Move faster', text: 'A very slow push in almost stops at a quarter of the speed. Walk at a normal pace.', pic: 'k/faster' },
    { title: 'Catch the peak', text: 'Start just before the action. 3 seconds of filming gives you 12 seconds of film.', pic: 'k/peak' },
  ],
  keySteps: ['High Frame Rate on, 1/200', 'Walk at a normal pace', '3 seconds become 12'],
  mistakes: [
    { sign: 'The light pulses', fix: 'Lamps flicker faster than you can see. Film in daylight, or test 1/100 under 50 Hz lamps.', pic: 'k/flicker' },
    { sign: 'The next clip is silent', fix: 'High Frame Rate is still on. Set it back to Disable.', pic: 'k/silent', source: CANON },
  ],
  practice: {
    task: 'Ask someone to jump, or pour water into a glass. Push in while it happens. Film it five times.',
    pass: ['The peak of the action was in the clip', 'The light did not pulse', 'You switched back to 25 fps afterwards'],
  },
  demo: 'shot',
  badge: 'Time Stretcher',
}
