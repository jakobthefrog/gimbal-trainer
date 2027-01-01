import type { Lesson } from '../types'
import { axes } from './axes'
import { balancePan } from './balance-pan'
import { balanceRoll } from './balance-roll'
import { balanceTilt } from './balance-tilt'
import { finalCheck } from './final-check'
import { folding } from './folding'
import { locksAndLevers } from './locks-and-levers'
import { aiTracking } from './ai-tracking'
import { modeChoice } from './mode-choice'
import { modeCustom } from './mode-custom'
import { modeInception } from './mode-inception'
import { modePf } from './mode-pf'
import { modePov } from './mode-pov'
import { modePtf } from './mode-ptf'
import { modeSport } from './mode-sport'
import { remote } from './remote'
import { mountPhone } from './mount-phone'
import { mountR5 } from './mount-r5'
import { parts } from './parts'
import { pushIn } from './push-in'
import { smoothWalk } from './smooth-walk'
import { staticHold } from './static-hold'
import { pullOut } from './pull-out'
import { pan } from './pan'
import { tiltReveal } from './tilt-reveal'
import { sideTracking } from './side-tracking'
import { follow } from './follow'
import { lead } from './lead'
import { orbit } from './orbit'
import { foregroundReveal } from './foreground-reveal'
import { lowAngle } from './low-angle'
import { riseDescend } from './rise-descend'
import { parallaxSlide } from './parallax-slide'
import { vertical } from './vertical'
import { slowMotion } from './slow-motion'
import { saveProfile } from './save-profile'

/** In teaching order. Add a finished lesson here and it opens in Learn, and in Shots if it is a shot. */
export const lessons: Lesson[] = [
  parts, axes, locksAndLevers, folding, mountR5, balanceTilt, balanceRoll, balancePan, finalCheck, mountPhone, saveProfile,
  remote, modePf, modePtf, modePov, modeCustom, modeSport, modeInception, aiTracking, modeChoice,
  smoothWalk, staticHold, pushIn, pullOut, pan, tiltReveal, sideTracking, follow,
  lead, orbit, foregroundReveal, lowAngle, riseDescend, parallaxSlide, vertical, slowMotion,
]
export const lessonById = (id: string) => lessons.find((l) => l.id === id)
