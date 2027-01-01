import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const pullOut: Lesson = {
  id: 'pull-out',
  endResult: 'The camera glides backward, the subject shrinks and the place around them appears.',
  when: [{ title: 'End a scene', pic: 's/away' }, { title: 'Show they are alone', pic: 's/alone' }, { title: 'Reveal the place', pic: 's/house' }],
  uses: ['Ending', 'Reveal', 'Emotion'],
  mode: pfMode('Tilt and roll stay level while you step backward. Only your turns reach the picture.'),
  setup: [ready, pressM('PF'), slowSmooth, recentre],
  settings: shotSettings('24-35mm', 'Wide lets more of the place in', 'Set for the wide end frame. Log: protect the highlights'),
  steps: [
    { title: 'Clear the path', text: 'Walk the route first and move anything you could trip on. A friend behind you is even better.', pic: 's/clear' },
    { title: 'Start close', text: 'Fill the frame with the subject and hold for 2 seconds.', pic: 's/close' },
    { title: 'Step back, toes first', text: 'Knees soft, short steps. Put the toes down, then the heel.', pic: 's/back' },
    { title: 'Let the place arrive', text: 'Keep the subject on the same spot as they get smaller.', pic: 's/arrive' },
    { title: 'Stop and hold', text: 'Slow down over two steps, then hold for 2 seconds.', pic: 's/two' },
  ],
  keySteps: ['Clear the path behind you', 'Back up slowly, toes first', 'Hold 2 seconds at both ends'],
  mistakes: [
    { sign: 'The frame swings as you look back', fix: 'Turn only your head. Learn the route before you film.', pic: 's/swing' },
    { sign: 'The last frame is weak', fix: 'Find the end frame first. Walk in from there, then film it backward.', pic: 's/weak' },
  ],
  practice: {
    task: 'Put a chair in the middle of a room. Pull out from 1 metre to about 4 metres. Film it five times.',
    pass: ['The chair stayed in the middle third', 'You never turned the camera to check your path', 'The last frame held still for 2 seconds'],
  },
  demo: 'shot',
  badge: 'Wide Goodbye',
}
