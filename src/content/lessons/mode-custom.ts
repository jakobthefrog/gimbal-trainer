import type { Lesson } from '../types'
import { practiceSettings, ready } from './shared'

export const modeCustom: Lesson = {
  id: 'mode-custom',
  endResult: 'The frame stays pointed one way while you move, or follows only the axes you picked.',
  resultPic: 'm/lock-result',
  when: [{ title: 'Hold a frame still', pic: 'static-hold' }, { title: 'Slide sideways', pic: 'parallax-slide' }, { title: 'Timelapse', pic: 'photo-timelapse' }],
  uses: [],
  mode: { name: 'Custom and All Lock', short: 'CUST', why: { text: 'You switch follow on or off for each axis. With all three off you get All Lock, for completely stable framing.', status: 'confirmed', source: 'Manual p. 49' } },
  setup: [
    { ...ready, title: 'Motor locks stay open', text: 'All Lock is a mode, held by the motors. The locks on the arms must be open when you power on.' },
    { title: 'Quick All Lock', text: 'Tap the trigger once, then press and hold it. Let go to return to the mode you were in.', status: 'confirmed', source: 'Manual p. 33' },
    { title: 'Five extra choices', text: 'Tilt only, roll only, tilt and roll, pan and roll, or none. Read from the manual\'s small icons.', status: 'unverified', source: 'Manual p. 49' },
  ],
  settings: practiceSettings('24-50mm', 'Longer shows a drifting frame sooner'),
  steps: [
    { title: 'Tap, then hold', text: 'From any mode: tap the trigger once, then press and keep holding.', pic: 'm/lock-hold', source: 'Manual p. 33' },
    { title: 'Move the handle', text: 'Turn and lean it a little. The camera keeps pointing the same way.', pic: 'm/lock-move', source: 'Manual p. 49' },
    { title: 'Let go', text: 'The gimbal returns to the mode you came from.', pic: 'm/release', source: 'Manual p. 33' },
    { title: 'Open Custom', text: 'For longer shots, press M until the screen says CUST, or pick it on the touchscreen.', pic: 'm/pick-cust', source: 'Manual p. 42-44' },
    { title: 'Choose the axes', text: 'Switch follow on only where you want it. All off is All Lock.', pic: 'm/cust-axes', source: 'Manual p. 49' },
  ],
  mistakes: [
    { sign: 'It follows fast instead of holding', fix: 'You held the trigger without the tap first. That is Sport.', pic: 'm/tap-first', source: 'Manual p. 33' },
    { sign: 'You closed the locks on the arms', fix: 'Those are for packing and balancing. Power off, open all three, start again.', pic: 'm/lock-word', source: 'Manual p. 26' },
  ],
  practice: {
    task: 'Aim at a picture on the wall. Hold All Lock and step sideways for 2 metres. Then do the same in PF and compare.',
    pass: ['The camera kept facing the same way in All Lock', 'You got All Lock on the first try three times in a row', 'You can say what changed in PF'],
  },
  demo: 'mode-custom',
  photoNeeded: 'The Custom screen on the touchscreen. The manual does not show what its axis buttons look like, so the picture here is only a sketch.',
  badge: 'Your Rules',
}
