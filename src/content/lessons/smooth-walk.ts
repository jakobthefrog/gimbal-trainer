import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const smoothWalk: Lesson = {
  id: 'smooth-walk',
  endResult: 'You walk and the picture floats. Nobody can count your steps.',
  when: [{ title: 'Toward something', pic: 'push-in' }, { title: 'Behind someone', pic: 'follow' }, { title: 'Beside someone', pic: 'side-tracking' }],
  uses: [],
  mode: pfMode('Tilt and roll stay level while you walk. Only your turns reach the picture.'),
  setup: [ready, pressM('PF'), slowSmooth, recentre],
  settings: shotSettings('24mm', 'Wide hides small bumps. Long lenses show them', 'Set it once, before you walk'),
  steps: [
    { title: 'Soften your knees', text: 'Sink a little, as if you are about to sit. Your legs take the bounce, because the gimbal cannot.', pic: 's/knees' },
    { title: 'Elbows in, both hands', text: 'Hold the handle in front of your chest. Keep your arms loose, like springs.', pic: 's/elbows' },
    { title: 'Heel, then toes', text: 'Put the heel down softly and roll forward onto the toes.', pic: 's/feet' },
    { title: 'Short, slow steps', text: 'Keep the camera gliding along one level line.', pic: 's/level' },
  ],
  mistakes: [
    { sign: 'It bounces with every step', fix: 'Bend your knees more and shorten your steps.', pic: 's/bounce' },
    { sign: 'It sways from side to side', fix: 'Your feet are too far apart. Walk as if along a line.', pic: 's/sway' },
  ],
  practice: {
    task: 'Hold the gimbal and walk 5 metres across a room toward a door handle. Film it five times.',
    pass: ['The handle stayed at the same height in the frame', 'You could not count your steps', 'Three takes in a row looked the same'],
  },
  demo: 'shot',
  link: { label: 'Next: use it in Push in', href: '#/learn/push-in' },
  badge: 'Soft Knees',
}
