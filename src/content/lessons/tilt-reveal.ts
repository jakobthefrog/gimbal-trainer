import type { Lesson } from '../types'
import { pressM, ready, recentre, shotSettings, slowSmooth } from './shared'

export const tiltReveal: Lesson = {
  id: 'tilt-reveal',
  endResult: 'The camera starts low and looks up, so the height of the subject comes as a surprise.',
  when: [{ title: 'Something tall', pic: 's/top' }, { title: 'A person, feet to face', pic: 'low-angle' }, { title: 'Ground to sky', pic: 'rise-descend' }],
  uses: ['Reveal', 'Opening', 'Place'],
  mode: { name: 'Pan and Tilt Follow', short: 'PTF', why: { text: 'Tilt follows your hands, which PF does not allow. Roll stays level.', status: 'confirmed', source: 'Manual p. 48' } },
  setup: [
    ready, pressM('PTF'), slowSmooth, recentre,
    { title: 'Or use the joystick', text: 'Push it up or down to tilt without leaning the handle.', status: 'confirmed', source: 'Manual p. 34' },
    { title: 'How high it looks', text: 'Tilt has an end stop. Sources disagree on where, so test yours before the shot.', status: 'unverified' },
  ],
  settings: shotSettings('24-35mm', 'Wide gives the top some room', 'Set for the sky. Log: protect the highlights', { value: 'Manual', note: 'Set it on the top, your end frame' }),
  steps: [
    { title: 'Frame the top first', text: 'Lean back until the top sits well in the frame. Step back if it does not fit.', pic: 's/top' },
    { title: 'Go down and hold', text: 'Lean forward to the lowest frame. Record 2 seconds.', pic: 's/low' },
    { title: 'Lean back slowly', text: 'Bring the top of the handle toward you. The lens rises after it.', pic: 's/lean', source: 'Manual p. 48' },
    { title: 'Arrive and hold', text: 'Slow down before the top, let it settle and hold for 2 seconds.', pic: 's/two' },
  ],
  keySteps: ['Find the top frame first', 'Lean the handle back slowly', 'Hold 2 seconds at both ends'],
  mistakes: [
    { sign: 'The building seems to fall over', fix: 'You are too close with a wide lens. Walk further back and frame it again.', pic: 's/falling' },
    { sign: 'It drifts sideways on the way up', fix: 'Pan follows too. Keep your wrists and shoulders square to the building.', pic: 's/diagonal' },
  ],
  practice: {
    task: 'Find a door, a tree or a tall house. Tilt from the ground to the top in about 6 seconds. Film it five times.',
    pass: ['The move started and stopped softly', 'The top had space above it', 'The picture did not drift sideways'],
  },
  demo: 'shot',
  badge: 'Look Up',
}
