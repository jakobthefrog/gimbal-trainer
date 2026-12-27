import type { Lesson } from '../types'
import { pushIn } from './push-in'

/** Add a finished lesson here and it opens in Learn and Shots. */
export const lessons: Lesson[] = [pushIn]
export const lessonById = (id: string) => lessons.find((l) => l.id === id)
