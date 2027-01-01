import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const follow: Lesson = {
  id: 'follow',
  endResult: 'You float behind someone and discover the place with them.',
  when: [{ title: 'Enter a place', pic: 'push-in' }, { title: 'Start a journey', pic: 's/away' }, { title: 'Walk through rooms', pic: 'one-take' }],
  uses: ['Movement', 'Opening', 'Place'],
  mode: pfMode('The camera turns when you turn, so you can follow them around a corner. Tilt and roll stay level.'),
  setup: [
    ready, pressM('PF'), slowSmooth, recentre,
    { title: 'Quick turns?', text: 'If they leave the frame in corners, try follow speed Medium.', status: 'starting', source: 'Manual p. 44' },
  ],
  settings: shotSettings('24-35mm', 'Wide shows where they are going', 'Going inside or out? Set it for where you end', { value: 'Servo AF', note: 'Subject detection on. No eyes to find from behind, so check it stays on them' }),
  steps: [
    { title: 'Fall in behind', text: 'Start 2 to 3 metres back, with the camera at their shoulder height.', pic: 's/behind' },
    { title: 'Let them start', text: 'They walk first. You follow one step later.', pic: 's/start' },
    { title: 'Keep the gap', text: 'Knees soft, same speed. They should stay the same size.', pic: 's/gap' },
    { title: 'Turn where they turned', text: 'Walk to the corner before you turn. The camera swings gently after you.', pic: 's/corner' },
    { title: 'Let them go', text: 'Stop, hold still and let them walk away. That is your ending.', pic: 's/away' },
  ],
  keySteps: ['2-3 m behind, shoulder height', 'Keep them the same size', 'Stop and let them walk away'],
  mistakes: [
    { sign: 'They grow and shrink', fix: 'The gap is changing. Ask them to keep an even, slow pace.', pic: 's/gapping' },
    { sign: 'You see only a back', fix: 'Drop back a step or move to one side, so the path shows.', pic: 's/onlyback' },
  ],
  practice: {
    task: 'Follow someone for 15 metres with one turn in the route. Film it five times.',
    pass: ['They stayed about the same size', 'The turn had no jerk', 'The last shot holds still as they leave'],
  },
  demo: 'shot',
  badge: 'Good Shadow',
}
