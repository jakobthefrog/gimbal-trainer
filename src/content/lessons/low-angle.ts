import type { Lesson } from '../types'
import { pfMode, pressM, ready, shotSettings, slowSmooth } from './shared'

export const lowAngle: Lesson = {
  id: 'low-angle',
  endResult: 'The camera floats just above the ground, and the subject looks tall and powerful.',
  when: [{ title: 'Make someone big', pic: 'k/giant' }, { title: 'Feet and wheels', pic: 's/feet' }, { title: 'Children and animals', pic: 'k/dog' }],
  uses: ['Emotion', 'Detail', 'Movement'],
  mode: pfMode('Tilt and roll stay stable, so you can tip the handle forward and the lens stays level.'),
  setup: [
    ready, pressM('PF'), slowSmooth,
    { title: 'Point the lens up', text: 'Push the joystick up or down to tilt the camera.', status: 'confirmed', source: 'Manual p. 34' },
    { title: 'Upside down?', text: 'The manual does not show the gimbal hanging under your hand. Keep the camera on top until we know it is safe.', status: 'unverified' },
    { title: 'No side handle', text: 'Hohem\'s twist handle comes with the Kit, or separately. You do not need it here.', status: 'confirmed', source: 'Manual p. 38' },
  ],
  settings: shotSettings('24mm', 'Wide makes the ground rush past', 'Set for the sky if it fills the frame'),
  steps: [
    { title: 'Turn the screen up', text: 'Flip out the R5 screen and face it upward, so you can see it from above.', pic: 'k/screen' },
    { title: 'Sink, do not bend over', text: 'Lower your hips, back straight. One knee down is fine for a shot without walking.', pic: 'k/crouch' },
    { title: 'Tip the handle forward', text: 'Lower the camera in front of you, slowly. Stop if the motors vibrate or the camera touches anything.', pic: 'k/tipped' },
    { title: 'Keep something close', text: 'Grass, stones or a wet street near the lens make the move feel fast.', pic: 'k/ground' },
  ],
  keySteps: ['Screen up, hips down', 'Tip the handle forward slowly', 'Keep the ground close'],
  mistakes: [
    { sign: 'The horizon leans', fix: 'Stand up, hold the handle upright and press the trigger twice to recentre.', pic: 'k/crooked', source: 'Manual p. 33' },
    { sign: 'It bounces more than usual', fix: 'Low walking is hard work. Keep takes under 5 seconds and rest between them.', pic: 's/bounce' },
  ],
  practice: {
    task: 'Place a shoe on the floor. Push in on it from 3 metres with the camera at knee height. Film it five times.',
    pass: ['The camera never touched the ground', 'The horizon was level', 'The height stayed the same from start to end'],
  },
  demo: 'shot',
  badge: 'Ground Control',
}
