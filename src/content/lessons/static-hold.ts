import type { Lesson } from '../types'
import { ready, shotSettings } from './shared'

export const staticHold: Lesson = {
  id: 'static-hold',
  endResult: 'The frame stands still, as if on a tripod, and only the world inside it moves.',
  when: [{ title: 'Show the place', pic: 's/house' }, { title: 'Let someone cross', pic: 's/cross' }, { title: 'Rest between moves', pic: 'sequence' }],
  uses: ['Opening', 'Place'],
  mode: { name: 'All Lock', short: 'LOCK', why: { text: 'No axis follows your hands, so the camera keeps pointing one way.', status: 'confirmed', source: 'Manual p. 49' } },
  setup: [
    ready,
    { title: 'Tap, then hold', text: 'Tap the trigger once, then press and hold it. All Lock ends when you let go.', status: 'confirmed', source: 'Manual p. 33' },
    { title: 'For a long shot', text: 'Choose Custom with all three axes off. Then you need not hold the trigger.', status: 'confirmed', source: 'Manual p. 49' },
    { title: 'Or its own legs', text: 'Stand the gimbal on its tripod, on a flat surface.', status: 'confirmed', source: 'Manual p. 70' },
  ],
  settings: shotSettings('24-50mm', 'Longer shows every small drift', 'Set for the brightest part. Log: protect the highlights', { value: 'Manual', note: 'Focus first, so it cannot hunt' }),
  steps: [
    { title: 'Plant your feet', text: 'Frame the shot. Stand with your feet apart and your knees soft.', pic: 's/plant' },
    { title: 'Lock the frame', text: 'Tap the trigger once, then press and keep holding.', pic: 'm/lock-hold', source: 'Manual p. 33' },
    { title: 'Elbows to your ribs', text: 'Breathe out slowly. All Lock stops the turning, but not your hands moving.', pic: 's/elbows' },
    { title: 'Count to ten', text: 'A long hold gives you room to cut.', pic: 's/ten' },
  ],
  keySteps: ['Feet apart, elbows in', 'Tap the trigger, then hold', 'Count to ten'],
  mistakes: [
    { sign: 'The frame creeps', fix: 'Your hands are drifting. Lean on a wall, or use the tripod.', pic: 's/creep' },
    { sign: 'The shot feels dead', fix: 'Wait until something moves: people, water or leaves.', pic: 's/dead' },
  ],
  practice: {
    task: 'Find a street, water or a tree in the wind. Hold five different frames for 10 seconds each.',
    pass: ['The edges of the frame stayed put', 'Something moved inside every frame', 'The horizon was level'],
  },
  demo: 'shot',
  badge: 'Human Tripod',
}
