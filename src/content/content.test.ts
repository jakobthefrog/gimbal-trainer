import { expect, test } from 'vitest'
import { hasArt } from '../components/Art'
import { lessons } from './lessons'
import { allChapters, chapterById } from './sections'

test('chapter ids are unique', () => {
  expect(new Set(allChapters.map((c) => c.id)).size).toBe(allChapters.length)
})

test.each(lessons)('lesson $id follows the chapter rules', (l) => {
  expect(chapterById(l.id)).toBeDefined()
  expect(l.steps.length).toBeGreaterThanOrEqual(3)
  expect(l.steps.length).toBeLessThanOrEqual(5)
  expect(l.when.length).toBeGreaterThan(0)
  expect(l.settings.length).toBeGreaterThan(0)
  expect(l.practice.pass.length).toBeGreaterThan(0)
  for (const x of [...l.when, ...l.steps, ...l.mistakes]) expect(hasArt(x.pic), x.pic).toBe(true)
  // A claim about the gimbal counts as confirmed only with a source.
  for (const f of [l.mode.why, ...l.setup]) if (f.status === 'confirmed') expect(f.source, f.text).toBeTruthy()
})

test('every chapter has a picture and a title that fits its card', () => {
  for (const c of allChapters) {
    expect(hasArt(c.id), c.id).toBe(true)
    expect((c.short ?? c.title).length, c.id).toBeLessThanOrEqual(20)
  }
})
