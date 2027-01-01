import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const orbit: Lesson = {
  id: 'orbit',
  endResult: 'The subject stands still in the middle while the whole background turns around them.',
  when: [{ title: 'A big moment', pic: 'low-angle' }, { title: 'Two people', pic: 's/pair' }, { title: 'A building or car', pic: 's/house' }],
  uses: ['Emotion', 'Movement', 'Detail'],
  mode: pfMode('Pan turns with you as you walk around the subject. Tilt and roll stay level.'),
  setup: [
    ready, pressM('PF'), slowSmooth, recentre,
    { title: 'Want help aiming?', text: 'AI tracking can keep a person centred. It follows the gimbal\'s own camera, so line it up with the R5 first.', status: 'confirmed', source: 'Manual p. 50-56' },
  ],
  settings: shotSettings('24-35mm', 'Wide makes the background turn more', 'Check it from both ends of the circle, because the light changes'),
  steps: [
    { title: 'Draw the circle', text: 'Choose a distance of about 2 metres. Walk the curve once and clear it.', pic: 'k/circle' },
    { title: 'Feet along, hands in', text: 'Your feet follow the circle. The handle always points at the subject.', pic: 'k/orbitfeet' },
    { title: 'Keep the distance', text: 'Imagine a rope between you and the subject. Keep it tight.', pic: 'k/rope' },
    { title: 'Start with a quarter', text: 'A quarter or half circle is enough. Hold 2 seconds at both ends.', pic: 'k/quarter' },
  ],
  keySteps: ['Walk a circle, 2 m away', 'Handle points at the subject', 'A quarter circle is enough'],
  mistakes: [
    { sign: 'The subject grows and shrinks', fix: 'Your circle is not round. Mark it with stones or leaves.', pic: 'k/spiral' },
    { sign: 'They slide across the frame', fix: 'You turn slower or faster than you walk. Slow down both.', pic: 's/slide' },
  ],
  practice: {
    task: 'Put a chair in an open room. Orbit a quarter circle to the left, then to the right. Do five of each.',
    pass: ['The chair stayed in the middle third', 'It stayed about the same size', 'You could not count your steps'],
  },
  demo: 'shot',
  badge: 'Full Circle',
}
