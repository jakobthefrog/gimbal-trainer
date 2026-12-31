import type { Lesson } from '../types'
import { powerOff } from './shared'

export const saveProfile: Lesson = {
  id: 'save-profile',
  endResult: 'Next time you set the arms to your saved numbers and need only a small adjustment.',
  when: [{ title: 'Right after balancing', pic: 'final-check' }, { title: 'New lens or filter', pic: 'b/lens-change' }, { title: 'A second camera', pic: 'mount-phone' }],
  uses: [],
  mode: powerOff('Write the numbers down right after balancing. Power comes after that.', 'Manual p. 26'),
  setup: [
    { title: 'Balanced and locked', text: 'Every lever tight. If an arm can slide, the number means nothing.', status: 'confirmed', source: 'Manual p. 23-25' },
    { title: 'Scales may be missing', text: 'The manual shows no numbers on the arms. If one has none, measure with a ruler from a point you can find again.', status: 'unverified' },
  ],
  settings: [
    { label: 'Focal length', value: 'Write it down', note: 'The balance only fits this setting', status: 'confirmed', source: 'Manual p. 21' },
    { label: 'Accessories', value: 'List them', note: 'Filter, microphone, cable', status: 'confirmed', source: 'Manual p. 15' },
    { label: 'Plate position', value: 'Mark it', note: 'Where the plate sits under the camera', status: 'confirmed', source: 'Manual p. 23' },
    { label: 'Orientation', value: 'Note it', note: 'Horizontal and vertical need a profile each', status: 'confirmed', source: 'Manual p. 15' },
  ],
  steps: [
    { title: 'Read each arm', text: 'Look straight at it, not from the side. Write exactly what you see.', pic: 'b/read' },
    { title: 'Take three photos', text: 'One each for tilt, roll and pan, close and sharp.', pic: 'b/photo' },
    { title: 'Fill in the profile', text: 'Open Balance and choose the camera. It saves as you type.', pic: 'save-profile' },
    { title: 'Save a backup', text: 'On the Me tab, tap "Save a backup". Keep the file somewhere other than this phone.', pic: 'b/backup' },
  ],
  mistakes: [
    { sign: 'The numbers do not work next time', fix: 'Something changed: focal length, filter or plate position. Check your notes, then save again.', pic: 'd/tilt-zoomed' },
    { sign: 'You read it at an angle', fix: 'Line your eye up with the mark, or use the photo.', pic: 'b/angle-read' },
  ],
  practice: {
    task: 'Save the R5 profile. Slide every arm out of place, then set it up again using only your numbers.',
    pass: ['All four readings are filled in', 'Your numbers got it close, with only small fixes', 'You saved a backup file'],
  },
  photoNeeded: 'Straight-on close-ups of every scale. With them, this lesson and the 3D model can show your real markings.',
  link: { label: 'Open Balance', href: '#/balance' },
  badge: 'On Record',
}
