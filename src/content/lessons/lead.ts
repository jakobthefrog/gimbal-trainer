import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const lead: Lesson = {
  id: 'lead',
  endResult: 'Someone walks toward the camera and never gets closer, so you read their face as they move.',
  when: [{ title: 'Talk while walking', pic: 's/pair' }, { title: 'Show a feeling', pic: 's/face' }, { title: 'Follow a guide', pic: 'one-take' }],
  uses: ['Movement', 'Emotion'],
  mode: pfMode('Tilt and roll stay level while you walk backward. Only your turns reach the picture.'),
  setup: [ready, pressM('PF'), slowSmooth, recentre],
  settings: shotSettings('24-35mm', 'Wide is steadier and keeps you close', 'Set for the face, in the darkest place you pass', { value: 'Servo AF', note: 'People and eye detection on' }),
  steps: [
    { title: 'Walk the route', text: 'Clear it and remember it. No stairs, kerbs or traffic.', pic: 's/clear' },
    { title: 'Bring a spotter', text: 'A friend walks behind you with a hand near your back and says when to stop.', pic: 'k/spotter' },
    { title: 'Match their speed', text: 'Start together, 2 to 3 metres apart. Knees soft, toes first.', pic: 'k/leadgap' },
    { title: 'Watch their eyes', text: 'Keep the eyes on the upper third line. They look past the camera, not into it.', pic: 'k/eyes' },
    { title: 'Let them pass', text: 'Stop, hold still and let them walk out beside you. That gives you a clean ending.', pic: 'k/pass' },
  ],
  keySteps: ['Clear route, spotter behind you', 'Same speed, 2-3 m apart', 'Stop and let them walk past'],
  mistakes: [
    { sign: 'They grow in the frame', fix: 'They walk faster than you. Ask them to slow down.', pic: 's/gapping' },
    { sign: 'The frame swings as you look back', fix: 'Trust your spotter and keep your eyes on the picture.', pic: 's/swing' },
  ],
  practice: {
    task: 'With a spotter, lead someone for 10 metres on flat ground. Film it five times.',
    pass: ['Their face stayed about the same size', 'You never turned around', 'The eyes were sharp from start to end'],
  },
  demo: 'shot',
  badge: 'Eyes Front',
}
