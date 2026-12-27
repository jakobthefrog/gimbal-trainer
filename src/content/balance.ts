/** Balancing order and moves, from the MT3 Pro manual v1.1, p. 21-26. */
export const balanceSteps = [
  {
    field: 'tiltVertical', photo: 'tilt', axis: 'tilt', title: 'Tilt, vertical',
    move: 'Unlock tilt and point the lens straight up. Loosen the mounting base knob and slide the base to your number.',
    check: 'The camera stays pointing up when you let go.',
    after: 'Tighten the knob.', source: 'Manual p. 22',
  },
  {
    field: 'tiltHorizontal', photo: 'tilt', axis: 'tilt', title: 'Tilt, horizontal',
    move: 'Point the lens forward. Open the upper lever on the mounting base, slide the plate to your number, then fine-tune with the knob.',
    check: 'The camera stays level on its own.',
    after: 'Lock the lever, then lock tilt.', source: 'Manual p. 23',
  },
  {
    field: 'roll', photo: 'roll', axis: 'roll', title: 'Roll',
    move: 'Unlock roll. Open the roll lever and slide the roll arm to your number.',
    check: 'The camera stays level and does not swing left or right.',
    after: 'Tighten the lever, then lock roll.', source: 'Manual p. 24',
  },
  {
    field: 'pan', photo: 'pan', axis: 'pan', title: 'Pan',
    move: 'Unlock pan. Open the pan lever and slide the pan arm to your number. Tilt the handle forward to test.',
    check: 'The camera stays still while the handle is tilted.',
    after: 'Lock the pan lever.', source: 'Manual p. 25',
  },
] as const
