import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const foregroundReveal: Lesson = {
  id: 'foreground-reveal',
  endResult: 'The frame begins behind something close, slides past it and uncovers the scene.',
  when: [{ title: 'Open a scene', pic: 's/house' }, { title: 'Meet someone', pic: 's/close' }, { title: 'Hide a cut', pic: 'matched-movement' }],
  uses: ['Reveal', 'Opening'],
  mode: pfMode('Tilt and roll stay level as you step sideways. Keep the handle facing the scene and pan stays calm.'),
  setup: [ready, pressM('PF'), slowSmooth, recentre],
  settings: shotSettings('24-50mm', 'Longer makes the foreground larger and softer', 'Set for the scene, not the dark foreground', { value: 'Manual', note: 'Set it on the scene, so it cannot jump to the foreground' }),
  steps: [
    { title: 'Find a cover', text: 'A tree, wall, door frame or shoulder. Stand about half a metre from it.', pic: 'k/cover' },
    { title: 'Focus past it', text: 'Step out, focus on the scene and leave the focus there.', pic: 'k/focuspast' },
    { title: 'Hide and hold', text: 'Step back until the cover fills most of the frame. Record 2 seconds.', pic: 'k/hide' },
    { title: 'Slide out', text: 'Step sideways in a straight line, slowly, until the scene is clear.', pic: 'k/slideout' },
    { title: 'Arrive and hold', text: 'Stop with the subject well placed and hold for 2 seconds.', pic: 's/two' },
  ],
  keySteps: ['Focus on the scene first', 'Start behind the cover', 'Step sideways, then hold'],
  mistakes: [
    { sign: 'The focus jumps to the tree', fix: 'Autofocus picked the nearest thing. Use manual focus.', pic: 'k/hunt' },
    { sign: 'It is over too fast', fix: 'Choose something wider, or step more slowly.', pic: 'k/thin' },
  ],
  practice: {
    task: 'Use a door frame. Start behind the wall and reveal a chair in the next room. Film it five times.',
    pass: ['The chair was sharp the moment it appeared', 'The camera kept facing the same way', 'The last frame held still for 2 seconds'],
  },
  demo: 'shot',
  badge: 'Peekaboo',
}
