import type { Lesson } from '../types'
import { ready, shotSettings } from './shared'

export const parallaxSlide: Lesson = {
  id: 'parallax-slide',
  endResult: 'You glide sideways. Near things rush past, far things hardly move, and the picture feels deep.',
  when: [{ title: 'A quiet view', pic: 'photo-panorama' }, { title: 'Someone alone', pic: 's/alone' }, { title: 'Things on a table', pic: 'photo-angles' }],
  uses: ['Place', 'Opening', 'Detail'],
  mode: { name: 'All Lock', short: 'LOCK', why: { text: 'No axis follows your hands, so the camera keeps facing one way while you step sideways.', status: 'confirmed', source: 'Manual p. 49' } },
  setup: [
    ready,
    { title: 'Tap, then hold', text: 'Tap the trigger once, then press and hold it. All Lock ends when you let go.', status: 'confirmed', source: 'Manual p. 33' },
    { title: 'For a long slide', text: 'Choose Custom with all three axes off. Then you need not hold the trigger.', status: 'confirmed', source: 'Manual p. 49' },
    { title: 'Pan Follow also works', text: 'But every small turn of your hands shows. Compare the two.', status: 'starting' },
  ],
  settings: shotSettings('35-50mm', 'Longer makes the layers look closer together', 'Set for the background. Log: protect the highlights', { value: 'Manual', note: 'Set it on the subject, not the foreground' }),
  steps: [
    { title: 'Find three layers', text: 'Something within a metre, a subject behind it and a far background.', pic: 'k/layers' },
    { title: 'Lock the direction', text: 'Face the scene. Tap the trigger once, then press and hold.', pic: 'm/lock-hold', source: 'Manual p. 33' },
    { title: 'Step, then close', text: 'Step sideways with one foot and bring the other to it. Do not cross your legs.', pic: 'k/sidestep' },
    { title: 'Let the near layer pass', text: 'One or two metres is enough. Hold 2 seconds at both ends.', pic: 'k/nearpass' },
  ],
  keySteps: ['Something close, something far', 'Tap the trigger, then hold', 'Step sideways, never cross'],
  mistakes: [
    { sign: 'It looks flat', fix: 'Nothing is close enough. Move within a metre of a plant, post or railing.', pic: 'k/flat' },
    { sign: 'The view turns as you slide', fix: 'All Lock is off. Tap once before you hold the trigger.', pic: 'k/turning', source: 'Manual p. 33' },
  ],
  practice: {
    task: 'Put a glass at the edge of a table and a chair behind it. Slide 1 metre past them. Film it five times.',
    pass: ['The glass crossed the chair in the frame', 'The background did not turn', 'The speed looked even'],
  },
  demo: 'shot',
  badge: 'Deep Slide',
}
