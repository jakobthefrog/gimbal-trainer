import type { Section } from './types'

/** The full outline. A chapter opens once a lesson with the same id exists in lessons/. */
export const sections: Section[] = [
  {
    id: 'A', title: 'Know your gimbal', summary: 'Every lock, lever and axis',
    chapters: [
      { id: 'parts', title: 'The parts and their names' },
      { id: 'axes', title: 'Tilt, roll and pan' },
      { id: 'locks-and-levers', title: 'Motor locks and arm levers' },
      { id: 'folding', title: 'Folding and unfolding safely' },
      { id: 'mount-r5', title: 'Mounting the R5' },
      { id: 'balance-tilt', title: 'Balancing tilt' },
      { id: 'balance-roll', title: 'Balancing roll' },
      { id: 'balance-pan', title: 'Balancing pan' },
      { id: 'final-check', title: 'Final balance check and power on' },
      { id: 'mount-phone', title: 'Mounting and balancing the phone' },
      { id: 'save-profile', title: 'Saving a balance profile' },
    ],
  },
  {
    id: 'B', title: 'The remote and modes', summary: 'What each mode does and when to use it',
    chapters: [
      { id: 'remote', title: 'Attaching, detaching and pairing' },
      { id: 'mode-pf', title: 'Pan Follow' },
      { id: 'mode-ptf', title: 'Pan and Tilt Follow' },
      { id: 'mode-pov', title: 'POV' },
      { id: 'mode-custom', title: 'Custom and all-axis lock' },
      { id: 'mode-sport', title: 'Sport' },
      { id: 'mode-inception', title: 'Inception' },
      { id: 'ai-tracking', title: 'AI tracking' },
      { id: 'mode-choice', title: 'Which mode for which shot' },
    ],
  },
  {
    id: 'C', title: 'First shots', summary: 'Smooth walking and simple moves', difficulty: 'Beginner',
    chapters: [
      { id: 'smooth-walk', title: 'How to walk smoothly' },
      { id: 'static-hold', title: 'Static hold', shot: true },
      { id: 'push-in', title: 'Push in', shot: true },
      { id: 'pull-out', title: 'Pull out', shot: true },
      { id: 'pan', title: 'Pan', shot: true },
      { id: 'tilt-reveal', title: 'Tilt reveal', shot: true },
      { id: 'side-tracking', title: 'Side tracking', shot: true },
      { id: 'follow', title: 'Follow from behind', shot: true },
    ],
  },
  {
    id: 'D', title: 'Building skills', summary: 'Moves that need footwork and timing', difficulty: 'Intermediate',
    chapters: [
      { id: 'lead', title: 'Lead shot, walking backwards', shot: true },
      { id: 'orbit', title: 'Orbit', shot: true },
      { id: 'foreground-reveal', title: 'Foreground reveal', shot: true },
      { id: 'low-angle', title: 'Low angle and handle positions', shot: true },
      { id: 'rise-descend', title: 'Rise and descend', shot: true },
      { id: 'parallax-slide', title: 'Parallax slide', shot: true },
      { id: 'vertical', title: 'Vertical shooting', shot: true },
      { id: 'slow-motion', title: 'Slow motion movement', shot: true },
    ],
  },
  {
    id: 'E', title: 'Advanced', summary: 'Transitions, dolly zoom and long takes', difficulty: 'Advanced',
    chapters: [
      { id: 'inception-roll', title: 'Inception roll', shot: true },
      { id: 'whip-pan', title: 'Whip pan transition', shot: true },
      { id: 'matched-movement', title: 'Matched-movement transitions', shot: true },
      { id: 'dolly-zoom', title: 'Dolly zoom', shot: true },
      { id: 'hyperlapse', title: 'Hyperlapse', shot: true },
      { id: 'one-take', title: 'One continuous take', shot: true },
      { id: 'sequence', title: 'Planning a full sequence' },
    ],
  },
  {
    id: 'F', title: 'Photography', summary: 'Using the gimbal for stills',
    chapters: [
      { id: 'photo-support', title: 'Gimbal as a standing support' },
      { id: 'photo-angles', title: 'Low and overhead angles' },
      { id: 'photo-panorama', title: 'Panoramas' },
      { id: 'photo-timelapse', title: 'Timelapse, static and moving' },
      { id: 'photo-slow-shutter', title: 'Slow shutter handheld' },
    ],
  },
]

export const allChapters = sections.flatMap((s) => s.chapters.map((c) => ({ ...c, section: s })))
export const chapterById = (id: string) => allChapters.find((c) => c.id === id)
