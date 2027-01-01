import type { Lesson } from '../types'
import { pfMode, pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const riseDescend: Lesson = {
  id: 'rise-descend',
  endResult: 'The camera lifts or sinks straight up and down, like a small crane, and the horizon stays level.',
  when: [{ title: 'Look over a wall', pic: 'k/overwall' }, { title: 'Reveal a view', pic: 'photo-panorama' }, { title: 'End a scene', pic: 's/away' }],
  uses: ['Reveal', 'Opening', 'Ending'],
  mode: pfMode('Tilt and roll stay level as your arms and legs move. The camera rises without nodding.'),
  setup: [
    ready, pressM('PF'), slowSmooth, recentre,
    { title: 'Look down as you rise?', text: 'Push the joystick gently during the move, or use PTF and lean the handle.', status: 'confirmed', source: 'Manual p. 34, 48' },
  ],
  settings: shotSettings('24-35mm', 'Wide shows more change in height', 'Set for the end frame. Rising often brings in the sky'),
  steps: [
    { title: 'Feet wide, hips low', text: 'Stand still with one foot a little ahead. Sink with a straight back, elbows in.', pic: 'k/crouch' },
    { title: 'Push with your legs', text: 'Hold 2 seconds, then stand up slowly.', pic: 'k/legs' },
    { title: 'Arms take over', text: 'Begin lifting your arms before your legs are straight, so the two become one move.', pic: 'k/arms' },
    { title: 'Settle at the top', text: 'Slow down, then hold for 2 seconds. To descend, do it all in reverse.', pic: 's/two' },
  ],
  keySteps: ['Feet wide, start low', 'Legs first, then arms', 'Hold 2 seconds at both ends'],
  mistakes: [
    { sign: 'It pauses halfway', fix: 'Your arms started too late. Overlap them with your legs.', pic: 'k/twostep' },
    { sign: 'It swings forward or back', fix: 'Keep the handle over your feet. Practise beside a door frame.', pic: 'k/lean' },
  ],
  practice: {
    task: 'Start behind a table, lower than its edge. Rise until you see what stands on it. Film it five times.',
    pass: ['There was no pause in the middle', 'The horizon stayed level', 'The camera rose in a straight line'],
  },
  demo: 'shot',
  badge: 'Human Crane',
}
