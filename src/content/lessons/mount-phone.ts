import type { Lesson } from '../types'
import { powerOff } from './shared'

export const mountPhone: Lesson = {
  id: 'mount-phone',
  endResult: 'The Pixel sits firmly in the clamp and stays level when you let go.',
  resultPic: 'd/phone-result',
  when: [{ title: 'Travelling light', pic: 'b/bag' }, { title: 'Vertical clips', pic: 'b/phone-vertical' }, { title: 'Second camera', pic: 'mount-phone' }],
  uses: [],
  mode: powerOff('Mount and balance the phone first, then power on.', 'Manual p. 26'),
  setup: [
    { title: '58 to 98 mm wide', text: 'The clamp fits phones in this range. Measure yours with its case on.', status: 'confirmed', source: 'Manual p. 67' },
    { title: 'Camera base off', text: 'The clamp goes where the camera mounting base sits. Loosen the base knob, press the safety lock and lift it out.', status: 'confirmed', source: 'Manual p. 13, 16' },
  ],
  device: 'Phone',
  settings: [
    { label: 'Case', value: 'Decide now', note: 'On or off changes the balance', status: 'confirmed', source: 'Manual p. 15' },
    { label: 'Orientation', value: 'Pick one', note: 'Changing it means balancing again', status: 'confirmed', source: 'Manual p. 15' },
    { label: 'Frame rate', value: '25 fps', note: 'To match the R5, if your camera app offers it', status: 'starting' },
    { label: 'Stabiliser', value: 'Test on and off', note: 'It may fight the gimbal', status: 'unverified' },
  ],
  steps: [
    { title: 'Clamp the phone', text: 'Open the clamp to fit and press the phone snugly against the rubber pads.', pic: 'd/clamp', source: 'Manual p. 16' },
    { title: 'Clamp on the gimbal', text: 'Open its lever, press the safety lock, slide the clamp in and lock the lever.', pic: 'd/clamp-in', source: 'Manual p. 16' },
    { title: 'Balance as usual', text: 'Tilt, roll, pan. The steps are basically the same as for a camera.', pic: 'd/phone-order', source: 'Manual p. 21' },
    { title: 'Power on and calibrate', text: 'Coming from the R5, run Auto Calibration. Motors set for a heavy camera can make a light phone shake.', pic: 'd/phone-auto', source: 'Manual p. 27, Fstoppers' },
    { title: 'Going vertical', text: 'Take the phone out, turn the clamp 90 degrees, put the phone back and balance again.', pic: 'd/phone-vertical', source: 'Manual p. 15, 17' },
  ],
  mistakes: [
    { sign: 'The phone buzzes or shakes', fix: 'The motors are too strong for it. Run Auto Calibration.', pic: 'd/phone-shake', source: 'Fstoppers' },
    { sign: 'The clamp presses a button', fix: 'Slide the phone along until the clamp sits between the buttons.', pic: 'd/phone-button' },
  ],
  practice: {
    task: 'Swap from the R5 to the phone, balance it and power on. Then film 10 seconds of slow walking.',
    pass: ['The phone did not slip when you tugged it', 'It stayed level with the power off', 'It started without buzzing'],
  },
  link: { label: 'Write down my phone numbers', href: '#/balance' },
  badge: 'Pocket Rig',
}
