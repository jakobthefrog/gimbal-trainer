import type { Lesson } from '../types'
import { ready } from './shared'

export const remote: Lesson = {
  id: 'remote',
  endResult: 'You take the remote off, turn the camera from across the room and see a live picture in your hand.',
  resultPic: 'm/remote-result',
  when: [{ title: 'Film yourself', pic: 'static-hold' }, { title: 'Camera out of reach', pic: 'photo-angles' }, { title: 'Gimbal on its tripod', pic: 'photo-support' }],
  uses: [],
  mode: { name: 'Any mode', short: 'ANY', why: { text: 'The remote is the touchscreen on the back of the handle. On the gimbal it powers on, pairs and charges by itself.', status: 'confirmed', source: 'Manual p. 40' } },
  setup: [
    ready,
    { title: 'Tripod on', text: 'Use a flat surface out of the wind before you walk away from it.', status: 'confirmed', source: 'Manual p. 70' },
    { title: 'About 10 metres', text: 'The range reviewers give. Walls and people may shorten it.', status: 'starting', source: 'Fstoppers, TechRadar' },
    { title: 'How it comes off', text: 'The manual does not show the release or the remote\'s own power button. Look for both before you pull.', status: 'unverified' },
  ],
  settings: [
    { label: 'Record from the remote', value: 'Test it', note: 'Needs Bluetooth or the control cable, and R5 support is not confirmed', status: 'unverified', source: 'Manual p. 34-35' },
    { label: 'Focus', value: 'Servo AF', note: 'Subject detection on, because you are not behind the camera', status: 'starting' },
  ],
  steps: [
    { title: 'Start with it attached', text: 'Hold power for 3 seconds. The remote wakes and pairs with the gimbal.', pic: 'm/remote-on', source: 'Manual p. 33, 40' },
    { title: 'Take it off', text: 'Hold the handle with your other hand. Three small lights appear in the empty slot.', pic: 'm/remote-off', source: 'Manual p. 39' },
    { title: 'Switch the remote on', text: 'Off the gimbal it needs its own power on, then it pairs by itself. The bottom light turns solid green.', pic: 'm/remote-solo', source: 'Manual p. 40' },
    { title: 'Move the camera', text: 'Joystick up and down tilts. Left and right pans.', pic: 'm/remote-stick', source: 'Manual p. 34' },
    { title: 'Put it back', text: 'It charges from the gimbal while attached.', pic: 'm/remote-back', source: 'Manual p. 40' },
  ],
  mistakes: [
    { sign: 'It will not connect', fix: 'Press the gimbal\'s side roller five times and the remote\'s side button five times.', pic: 'm/remote-pair', source: 'Manual p. 34' },
    { sign: 'The remote shows a different frame', fix: 'It shows the gimbal\'s own small camera, not the R5. Check the R5 before you record.', pic: 'm/remote-offset', source: 'Manual p. 56' },
  ],
  practice: {
    task: 'Put the gimbal on its tripod. From 3 metres away, frame a chair with the joystick, then put the remote back.',
    pass: ['The remote connected without help', 'The chair was centred on the R5, not only on the remote', 'The remote was charging again at the end'],
  },
  photoNeeded: 'The remote attached, coming off, and its edges close up, so this lesson can show the release and the power button.',
  badge: 'Long Arm',
}
