import type { Lesson } from '../types'

export const pushIn: Lesson = {
  id: 'push-in',
  endResult: 'The camera glides straight toward the subject, which grows in the frame without bobbing or drifting.',
  when: [
    { title: 'Build tension', pic: 'push-in/tension' },
    { title: 'Open a scene', pic: 'push-in/open' },
    { title: 'Give still things life', pic: 'push-in/still' },
  ],
  uses: ['Opening', 'Emotion', 'Detail'],
  mode: {
    name: 'Pan Follow', short: 'PF',
    why: {
      text: 'Tilt and roll stay stable, so small height changes in your hands do not tip the frame. Only pan follows you.',
      status: 'confirmed', source: 'Manual p. 48',
    },
  },
  setup: [
    { title: 'Unlock all three', text: 'Open every motor lock before you power on.', status: 'confirmed', source: 'Manual p. 26' },
    { title: 'Press M', text: 'Until the screen shows PF.', status: 'confirmed', source: 'Manual p. 33' },
    { title: 'Slow and Smooth', text: 'Follow speed Slow, response Smooth, so small wrist turns do not swing the frame.', status: 'starting' },
    { title: 'Trigger twice', text: 'Recentres the camera. Do it before each take.', status: 'confirmed', source: 'Manual p. 33' },
    { title: 'Still swinging sideways?', text: 'Tap the trigger once, then press and hold it. That keeps All Lock on while you walk.', status: 'confirmed', source: 'Manual p. 33' },
  ],
  settings: [
    { label: 'Frame rate', value: '25 fps', note: 'Your usual', status: 'confirmed' },
    { label: 'Shutter', value: '1/50', note: 'Under US lights, test 1/60 if you see flicker', status: 'starting' },
    { label: 'Focal length', value: '24-35mm', note: 'Set it before balancing. Do not zoom during the shot', status: 'starting' },
    { label: 'Focus', value: 'Servo AF', note: 'Subject detection on', status: 'starting' },
    { label: 'Exposure', value: 'Manual', note: 'Set for the end frame. Log: protect the highlights', status: 'starting' },
    { label: 'Stabiliser', value: 'Test on and off', note: 'It may fight the gimbal', status: 'unverified' },
    { label: 'Daylight', value: 'ND filter', note: 'Rebalance after fitting it', status: 'starting' },
  ],
  steps: [
    { title: 'Find the end first', pic: 'push-in/end-first', text: 'Stand where the shot will finish and frame it. Then back up 5 or 6 steps in a straight line.' },
    { title: 'Get low and close', pic: 'push-in/low', text: 'Bend your knees, tuck in your elbows and hold the handle with both hands.' },
    { title: 'Hold, then go', pic: 'push-in/hold', text: 'Record 2 seconds standing still, then start walking slowly.' },
    { title: 'Roll your feet', pic: 'push-in/feet', text: 'Short steps, heel to toe. Keep your head at one height and the subject on the same spot in the frame.' },
    { title: 'Land softly', pic: 'push-in/land', text: 'Slow down over the last two steps. Hold the end frame for 2 seconds.' },
  ],
  keySteps: ['Frame the end, then back up 5-6 steps', 'Knees bent, slow heel-to-toe steps', 'Hold 2 seconds at both ends'],
  mistakes: [
    { sign: 'The picture bobs up and down', pic: 'push-in/bob', fix: 'Bend your knees and take shorter steps. The gimbal cannot remove bounce.' },
    { sign: 'The subject drifts sideways', pic: 'push-in/drift', fix: 'Walk straight at a mark on the floor below the subject.' },
    { sign: 'The stop looks sudden', pic: 'push-in/stop', fix: 'Start slowing two steps before the end.' },
    { sign: 'Nothing seems to move', pic: 'push-in/nothing', fix: 'Start further back, or pass something close to the lens.' },
  ],
  practice: {
    task: 'Put a cup on a table. Film five push-ins from about 4 metres to 1 metre, each lasting around 6 seconds.',
    pass: [
      'Three takes in a row keep the cup in the middle third of the frame',
      'You cannot count your steps when you watch them back',
      'Each take starts and ends with a still hold',
    ],
  },
  animation: 'push-in',
  badge: 'Smooth Approach',
}
