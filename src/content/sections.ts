import type { Section } from './types'

/** The full outline. A chapter opens once a lesson with the same id exists in lessons/. */
export const sections: Section[] = [
  {
    id: 'A', nav: 'Gimbal', title: 'Know your gimbal', summary: 'Every lock, lever and axis',
    chapters: [
      { id: 'parts', title: 'The parts and their names', short: 'Parts' },
      { id: 'axes', title: 'Tilt, roll and pan', short: 'The three axes' },
      { id: 'locks-and-levers', title: 'Motor locks and arm levers', short: 'Locks and levers' },
      { id: 'folding', title: 'Folding and unfolding safely', short: 'Fold and unfold' },
      { id: 'mount-r5', title: 'Mounting the R5', short: 'Mount the R5' },
      { id: 'balance-tilt', title: 'Balancing tilt', short: 'Balance tilt' },
      { id: 'balance-roll', title: 'Balancing roll', short: 'Balance roll' },
      { id: 'balance-pan', title: 'Balancing pan', short: 'Balance pan' },
      { id: 'final-check', title: 'Final balance check and power on', short: 'Final check' },
      { id: 'mount-phone', title: 'Mounting and balancing the phone', short: 'Mount the phone' },
      { id: 'save-profile', title: 'Saving a balance profile', short: 'Save a profile' },
    ],
  },
  {
    id: 'B', nav: 'Modes', title: 'The remote and modes', summary: 'What each mode does and when to use it',
    chapters: [
      { id: 'remote', title: 'Attaching, detaching and pairing', short: 'The remote' },
      { id: 'mode-pf', title: 'Pan Follow' },
      { id: 'mode-ptf', title: 'Pan and Tilt Follow', short: 'Pan and Tilt Follow' },
      { id: 'mode-pov', title: 'POV' },
      { id: 'mode-custom', title: 'Custom and all-axis lock', short: 'Custom and All Lock' },
      { id: 'mode-sport', title: 'Sport' },
      { id: 'mode-inception', title: 'Inception' },
      { id: 'ai-tracking', title: 'AI tracking' },
      { id: 'mode-choice', title: 'Which mode for which shot', short: 'Choosing a mode' },
    ],
  },
  {
    id: 'C', nav: 'First shots', title: 'First shots', summary: 'Smooth walking and simple moves', difficulty: 'Beginner',
    chapters: [
      { id: 'smooth-walk', title: 'How to walk smoothly', short: 'Walk smoothly' },
      { id: 'static-hold', title: 'Static hold', shot: true },
      { id: 'push-in', title: 'Push in', shot: true },
      { id: 'pull-out', title: 'Pull out', shot: true },
      { id: 'pan', title: 'Pan', shot: true },
      { id: 'tilt-reveal', title: 'Tilt reveal', shot: true },
      { id: 'side-tracking', title: 'Side tracking', shot: true },
      { id: 'follow', title: 'Follow from behind', short: 'Follow', shot: true },
    ],
  },
  {
    id: 'D', nav: 'Skills', title: 'Building skills', summary: 'Moves that need footwork and timing', difficulty: 'Intermediate',
    chapters: [
      { id: 'lead', title: 'Lead shot, walking backwards', short: 'Lead shot', shot: true },
      { id: 'orbit', title: 'Orbit', shot: true },
      { id: 'foreground-reveal', title: 'Foreground reveal', shot: true },
      { id: 'low-angle', title: 'Low angle and handle positions', short: 'Low angle', shot: true },
      { id: 'rise-descend', title: 'Rise and descend', shot: true },
      { id: 'parallax-slide', title: 'Parallax slide', shot: true },
      { id: 'vertical', title: 'Vertical shooting', short: 'Vertical', shot: true },
      { id: 'slow-motion', title: 'Slow motion movement', short: 'Slow motion', shot: true },
    ],
  },
  {
    id: 'E', nav: 'Advanced', title: 'Advanced', summary: 'Transitions, dolly zoom and long takes', difficulty: 'Advanced',
    chapters: [
      { id: 'inception-roll', title: 'Inception roll', shot: true },
      { id: 'whip-pan', title: 'Whip pan transition', short: 'Whip pan', shot: true },
      { id: 'matched-movement', title: 'Matched-movement transitions', short: 'Matched moves', shot: true },
      { id: 'dolly-zoom', title: 'Dolly zoom', shot: true },
      { id: 'hyperlapse', title: 'Hyperlapse', shot: true },
      { id: 'one-take', title: 'One continuous take', short: 'One take', shot: true },
      { id: 'sequence', title: 'Planning a full sequence', short: 'Plan a sequence' },
    ],
  },
  {
    id: 'F', nav: 'Photo', title: 'Photography', summary: 'Using the gimbal for stills',
    chapters: [
      { id: 'photo-support', title: 'Gimbal as a standing support', short: 'Steady support' },
      { id: 'photo-angles', title: 'Low and overhead angles', short: 'Low and overhead' },
      { id: 'photo-panorama', title: 'Panoramas' },
      { id: 'photo-timelapse', title: 'Timelapse, static and moving', short: 'Timelapse' },
      { id: 'photo-slow-shutter', title: 'Slow shutter handheld', short: 'Slow shutter' },
    ],
  },
]

export const allChapters = sections.flatMap((s) => s.chapters.map((c) => ({ ...c, section: s })))
export const chapterById = (id: string) => allChapters.find((c) => c.id === id)
