import type { Lesson } from '../types'
import { powerOff } from './shared'

export const mountR5: Lesson = {
  id: 'mount-r5',
  endResult: 'The R5 sits firmly on the gimbal, with nothing that can twist, slip or catch.',
  resultPic: 'd/mount-result',
  when: [{ title: 'Every setup', pic: 'mount-r5' }, { title: 'After a lens change', pic: 'b/lens-change' }, { title: 'After a battery swap', pic: 'b/battery' }],
  uses: [],
  mode: powerOff('Mount the camera with the gimbal off. Standby also works if you only take the camera off for a moment.', 'Manual p. 15'),
  setup: [
    { title: 'Locks closed', text: 'Tilt and roll locked, so the arms stay put.', status: 'confirmed', source: 'Manual p. 8' },
    { title: 'Up to 2.5 kg', text: 'That is camera, lens and everything attached.', status: 'confirmed', source: 'Manual p. 66' },
    { title: 'Up to 225 mm deep', text: 'Camera and lens together. Your 24-105 grows as it zooms, so measure it at the longest setting you will use.', status: 'confirmed', source: 'Manual p. 67' },
  ],
  settings: [
    { label: 'Battery and card', value: 'In', note: 'Changing them later means taking the camera off', status: 'confirmed', source: 'Manual p. 15' },
    { label: 'Strap', value: 'Off', note: 'It can catch in the arms', status: 'starting' },
    { label: 'Lens', value: 'On', note: 'With the filter you plan to use', status: 'confirmed', source: 'Manual p. 15' },
    { label: 'Power', value: 'Off', note: 'Until it sits on the gimbal', status: 'starting' },
  ],
  steps: [
    { title: 'Split the plates', text: 'Loosen the knob on the lower plate and take the upper plate off. Fold out its small stop.', pic: 'd/plates', source: 'Manual p. 10' },
    { title: 'Plate on the camera', text: 'Turn the stop toward the lens. Press the camera against it, then tighten the screw firmly.', pic: 'd/plate-on', source: 'Manual p. 11' },
    { title: 'Join the plates', text: 'Fit the upper plate into the rail of the lower one until it clicks. Tighten the knob.', pic: 'd/join', source: 'Manual p. 11' },
    { title: 'Set the width', text: 'Open the lower lever on the base, slide it out to fit the camera and lock it.', pic: 'd/width', source: 'Manual p. 12' },
    { title: 'Onto the gimbal', text: 'Open the upper lever, press the safety lock, slide the camera in and lock the lever. Tug gently to check.', pic: 'd/onto', source: 'Manual p. 12' },
  ],
  mistakes: [
    { sign: 'The camera twists on its plate', fix: 'Press it against the stop before you tighten the screw.', pic: 'd/twist', source: 'Manual p. 11' },
    { sign: 'The balance is lost after a battery swap', fix: 'Loosen only the lower plate knob. Take the camera off with its upper plate, and leave the rest.', pic: 'd/battery', source: 'Manual p. 15' },
  ],
  practice: {
    task: 'Over a bed or sofa, mount the R5 and take it off again three times.',
    pass: ['You heard the click every time', 'The camera did not move when you tugged it', 'You could take it off for a battery swap without moving the lower plate'],
  },
  badge: 'Firm Hold',
}
