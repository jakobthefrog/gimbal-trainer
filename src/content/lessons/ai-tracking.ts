import type { Lesson } from '../types'
import { ready } from './shared'

export const aiTracking: Lesson = {
  id: 'ai-tracking',
  endResult: 'You walk around, and the gimbal turns by itself to keep you in the frame.',
  resultPic: 'm/ai-result',
  when: [{ title: 'Film yourself', pic: 'static-hold' }, { title: 'Follow one person', pic: 'follow' }, { title: 'Circle a subject', pic: 'orbit' }],
  uses: [],
  mode: { name: 'AI tracking', short: 'AI', why: { text: 'A small camera on the tilt arm watches the subject and turns the gimbal. It works beside your R5, not through it.', status: 'confirmed', source: 'Manual p. 3, 50-53' } },
  setup: [
    ready,
    { title: '0.5 to 7 metres', text: 'For people and most objects. Up to 15 metres for something as large as a car.', status: 'confirmed', source: 'Manual p. 50' },
    { title: 'Good, even light', text: 'Avoid strong light behind the subject, and the dark.', status: 'confirmed', source: 'Manual p. 50' },
    { title: 'Hand signals', text: 'From 0.5 to 5 metres. An OK sign starts tracking. An open palm stops it.', status: 'confirmed', source: 'Manual p. 54' },
  ],
  settings: [
    { label: 'Focus', value: 'Servo AF', note: 'Subject detection on. The gimbal turns the camera, the R5 still has to focus', status: 'starting' },
    { label: 'Focal length', value: '24-35mm', note: 'Room for error around the subject', status: 'starting' },
    { label: 'Frame rate', value: '25 fps', note: 'Your usual', status: 'confirmed' },
    { label: 'Shutter', value: '1/50', note: 'Under 60 Hz lights, test 1/60 if you see flicker', status: 'starting' },
  ],
  steps: [
    { title: 'Switch the AI camera on', text: 'The small switch is near the top of the tilt arm, on the side facing you.', pic: 'm/ai-switch', source: 'Manual p. 2, 50' },
    { title: 'Open the live picture', text: 'Swipe right on the touchscreen.', pic: 'm/ai-swipe', source: 'Manual p. 51' },
    { title: 'Double-tap the subject', text: 'A green frame means tracking has started. Double-tap someone else to change target.', pic: 'm/ai-tap', source: 'Manual p. 51' },
    { title: 'Let it work', text: 'Hold the handle still, or put it on the tripod. Ask the subject to move slowly at first.', pic: 'm/ai-move' },
    { title: 'Stop tracking', text: 'Tap three times anywhere on the screen, or pull the trigger once.', pic: 'm/ai-stop', source: 'Manual p. 33, 51' },
  ],
  mistakes: [
    { sign: 'It loses the person', fix: 'Come closer than 7 metres, and turn away from strong backlight.', pic: 'm/ai-lost', source: 'Manual p. 50' },
    { sign: 'Centred on the remote, not on the R5', fix: 'Hold the remote\'s side button, line up the live picture with the joystick, then hold the button again.', pic: 'm/remote-offset', source: 'Manual p. 56' },
  ],
  practice: {
    task: 'Put the gimbal on its tripod. Start tracking yourself with a hand signal, walk a slow half circle, then stop it.',
    pass: ['It started and stopped with your hand', 'You stayed in the R5 frame all the way', 'The R5 kept you in focus'],
  },
  badge: 'Extra Pair of Eyes',
}
