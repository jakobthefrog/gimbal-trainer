import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const pan: Lesson = {
  id: 'pan',
  endResult: 'The view slides sideways at one calm speed and comes to rest on something worth seeing.',
  when: [{ title: 'Show a wide view', pic: 'photo-panorama' }, { title: 'Link two people', pic: 's/pair' }, { title: 'Go with a walker', pic: 's/cross' }],
  uses: ['Opening', 'Place', 'Reveal'],
  mode: pfMode('Pan follows your turn while tilt and roll stay level, so the horizon stays straight.'),
  setup: [
    ready, pressM('PF'), slowSmooth, recentre,
    { title: 'No body turn?', text: 'Push the joystick left or right and the gimbal pans for you.', status: 'confirmed', source: 'Manual p. 34' },
  ],
  settings: shotSettings('24-50mm', 'Longer needs a slower pan', 'Set for the brightest part of the whole sweep', { value: 'Manual', note: 'Set it on the end frame' }),
  steps: [
    { title: 'Feet toward the end', text: 'Point your feet at the last frame. Then twist your upper body back to the first.', pic: 's/twist' },
    { title: 'Hold the start', text: 'Record 2 seconds before you move.', pic: 's/two' },
    { title: 'Unwind slowly', text: 'Turn from the hips at one speed. Your body ends up comfortable and steady.', pic: 's/unwind' },
    { title: 'Let it settle', text: 'The camera arrives a moment after you. Hold still until it stops, then 2 seconds more.', pic: 's/settle' },
  ],
  keySteps: ['Feet toward the end frame', 'Turn from the hips, slowly', 'Wait for the camera to settle'],
  mistakes: [
    { sign: 'The picture stutters', fix: 'You are too fast. Try about 7 seconds for something to cross the frame.', pic: 's/stutter' },
    { sign: 'It overshoots, then comes back', fix: 'Choose the end frame first and slow down before you reach it.', pic: 's/overshoot' },
  ],
  practice: {
    task: 'Pick two objects a quarter turn apart. Pan from one to the other in about 8 seconds. Film it five times.',
    pass: ['The speed looked even', 'The pan ended on the object without a correction', 'Both ends held still for 2 seconds'],
  },
  demo: 'shot',
  badge: 'Slow Sweep',
}
