import type { Lesson } from '../types'
import { powerOff } from './shared'

export const parts: Lesson = {
  id: 'parts',
  endResult: 'You can touch each part you use during setup and say its name.',
  resultPic: 'd/parts-result',
  when: [{ title: 'Follow a lesson', pic: 'b/phone-lesson' }, { title: 'Read the manual', pic: 'b/manual' }, { title: 'Find a problem', pic: 'b/search' }],
  uses: [],
  mode: powerOff('Leave it off while you explore. Running it without a camera can make the motors shake or damage it.', 'Manual p. 70'),
  setup: [
    { title: 'Tripod on', text: 'Screw it into the bottom of the handle and open the legs on a flat surface.', status: 'confirmed', source: 'Manual p. 8' },
    { title: 'Stand behind it', text: 'Left and right in these lessons mean your left and right from behind the camera.', status: 'confirmed', source: 'How this app describes it' },
  ],
  settings: [{ label: 'Camera', value: 'Not needed', note: 'Leave the R5 in its bag for this one', status: 'starting' }],
  steps: [
    { title: 'The handle', text: 'Find the power button, the trigger, the side roller and the remote.', pic: 'd/handle', source: 'Manual p. 2-3' },
    { title: 'The pan parts', text: 'On top of the handle: pan motor and pan lock. Then the pan arm with its lever.', pic: 'd/pan-parts', source: 'Manual p. 3' },
    { title: 'The roll parts', text: 'Low behind the camera: roll motor and roll lock. Then the roll arm with its lever.', pic: 'd/roll-parts', source: 'Manual p. 2-3' },
    { title: 'The tilt parts', text: 'Beside the camera: tilt motor, tilt lock and tilt arm.', pic: 'd/tilt-parts', source: 'Manual p. 3' },
    { title: 'The mounting base', text: 'It holds the camera. Find its knob, its upper and lower levers, and the fine-tuning knob.', pic: 'd/base-parts', source: 'Manual p. 2, 9, 12' },
  ],
  mistakes: [
    { sign: 'Mixing up locks and levers', fix: 'A lock stops a motor turning. A lever lets an arm slide.', pic: 'd/lock-lever' },
    { sign: 'Turning the wrong knob', fix: 'The base knob holds the base. The fine-tuning knob moves the camera.', pic: 'd/two-knobs', source: 'Manual p. 22-23' },
  ],
  practice: {
    task: 'Close the app and stand behind the gimbal. Touch each part and say its name out loud.',
    pass: ['You found all three motors and all three locks', 'You found the roll lever and the pan lever', 'You told the base knob and the fine-tuning knob apart'],
  },
  badge: 'First Names',
}
