import type { Lesson } from '../types'
import { axes } from './axes'
import { balancePan } from './balance-pan'
import { balanceRoll } from './balance-roll'
import { balanceTilt } from './balance-tilt'
import { finalCheck } from './final-check'
import { folding } from './folding'
import { locksAndLevers } from './locks-and-levers'
import { mountPhone } from './mount-phone'
import { mountR5 } from './mount-r5'
import { parts } from './parts'
import { pushIn } from './push-in'
import { saveProfile } from './save-profile'

/** In teaching order. Add a finished lesson here and it opens in Learn, and in Shots if it is a shot. */
export const lessons: Lesson[] = [
  parts, axes, locksAndLevers, folding, mountR5, balanceTilt, balanceRoll, balancePan, finalCheck, mountPhone, saveProfile,
  pushIn,
]
export const lessonById = (id: string) => lessons.find((l) => l.id === id)
