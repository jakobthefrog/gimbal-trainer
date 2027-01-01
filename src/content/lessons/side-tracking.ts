import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const sideTracking: Lesson = {
  id: 'side-tracking',
  endResult: 'You travel beside someone. They stay still in the frame while the world slides past.',
  when: [{ title: 'Walk and talk', pic: 's/pair' }, { title: 'A runner', pic: 'mode-sport' }, { title: 'Show the place', pic: 's/passing' }],
  uses: ['Movement', 'Place'],
  mode: pfMode('The manual suggests it for horizontal tracking. Tilt and roll stay level.'),
  setup: [ready, pressM('PF'), slowSmooth, recentre],
  settings: shotSettings('24-35mm', 'Wide is steadier and shows the place', 'Set for the brightest place you pass'),
  steps: [
    { title: 'Walk two lines', text: 'Agree on a route. You walk beside them, 2 to 3 metres away.', pic: 's/parallel' },
    { title: 'Handle toward them', text: 'Your feet go forward. Your hands and the handle point sideways at the subject.', pic: 's/sideways' },
    { title: 'Match their speed', text: 'Keep them on the same spot, with more space in front than behind.', pic: 's/pace' },
    { title: 'Pass things close by', text: 'Trees, posts or cars between you make the speed visible.', pic: 's/passing' },
  ],
  keySteps: ['Two parallel lines, 2-3 m apart', 'Handle points at them', 'Same speed, space in front'],
  mistakes: [
    { sign: 'They slide out of the frame', fix: 'Your speeds differ. Ask them to walk slower and keep it even.', pic: 's/slide' },
    { sign: 'You end up behind them', fix: 'Your line is bending. Aim at a mark far ahead of you.', pic: 's/bend' },
  ],
  practice: {
    task: 'Ask someone to walk 10 metres in a straight line. Track them from the side five times.',
    pass: ['They stayed in the same third of the frame', 'They stayed about the same size', 'You could not count your steps'],
  },
  demo: 'shot',
  badge: 'Side by Side',
}
