import type { Lesson } from '../types'
import { powerOff } from './shared'

export const locksAndLevers: Lesson = {
  id: 'locks-and-levers',
  endResult: 'You know at a glance what is locked, what is loose, and what each one stops.',
  resultPic: 'd/locks-result',
  when: [{ title: 'Before balancing', pic: 'balance-roll' }, { title: 'Before power on', pic: 'b/power' }, { title: 'Before packing', pic: 'b/bag' }],
  uses: [],
  mode: powerOff('Practise with the motors off. Before you ever power on, all three locks must be open.', 'Manual p. 26'),
  setup: [
    { title: '3 motor locks', text: 'Tilt, roll and pan. Slide down to open, up to close. Closed, that axis cannot turn.', status: 'confirmed', source: 'Manual p. 8, 22-25' },
    { title: '2 arm levers', text: 'Roll and pan. Open, that arm can slide.', status: 'confirmed', source: 'Manual p. 3, 24-25' },
    { title: 'And two on the base', text: 'The upper lever frees the camera plate. The lower lever sets the width for your camera.', status: 'confirmed', source: 'Manual p. 12' },
  ],
  settings: [{ label: 'Camera', value: 'Off the gimbal', note: 'Easier to learn with nothing to drop', status: 'starting' }],
  steps: [
    { title: 'Close all three locks', text: 'Push each axis gently. Nothing should turn.', pic: 'd/three-closed', source: 'Manual p. 2-3' },
    { title: 'Open one at a time', text: 'Hold the arm, open the lock and feel it swing. Close it again.', pic: 'd/lock-open' },
    { title: 'Slide the roll arm', text: 'Open the roll lever, slide the arm a little, then tighten the lever.', pic: 'd/roll-slide', source: 'Manual p. 24' },
    { title: 'Slide the pan arm', text: 'The same again with the pan lever.', pic: 'd/pan-lever', source: 'Manual p. 25' },
  ],
  mistakes: [
    { sign: 'Powering on with a lock closed', fix: 'Say "tilt, roll, pan, open" before you press power.', pic: 'd/locked-power', source: 'Manual p. 26' },
    { sign: 'An arm slips after balancing', fix: 'Tighten its lever before you move to the next axis.', pic: 'd/roll-slip', source: 'Manual p. 24' },
    { sign: 'An arm will not slide', fix: 'Do not force it. Check that you opened its lever, not its lock.', pic: 'd/stuck' },
    { sign: 'The camera swings into the arm', fix: 'Hold the camera with one hand before you open a lock.', pic: 'd/drop' },
  ],
  practice: {
    task: 'Ask someone to set the locks and levers at random. Without touching, say what is open. Then check.',
    pass: ['You got all three locks right', 'You got both arm levers right', 'You finished with every lock and lever closed'],
  },
  demo: 'locks',
  badge: 'Lock Keeper',
}
