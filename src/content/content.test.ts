import { expect, test } from 'vitest'
import { hasArt } from '../components/Art'
import { hasAnimation } from '../components/ShotAnimation'
import { lessons } from './lessons'
import { MODES } from './modes'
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
  if (l.resultPic) expect(hasArt(l.resultPic), l.resultPic).toBe(true)
  // A claim about the gimbal counts as confirmed only with a source.
  for (const f of [l.mode.why, ...l.setup]) if (f.status === 'confirmed') expect(f.source, f.text).toBeTruthy()
})

test('every chapter has a picture and a title that fits its card', () => {
  for (const c of allChapters) {
    expect(hasArt(c.id), c.id).toBe(true)
    expect((c.short ?? c.title).length, c.id).toBeLessThanOrEqual(20)
  }
})

test('shots have the three field steps, and other lessons cite the manual', () => {
  for (const l of lessons) {
    if (chapterById(l.id)!.shot) expect(l.keySteps, l.id).toHaveLength(3)
    // The field card shows the animation and these four settings.
    if (chapterById(l.id)!.shot || l.demo === 'shot') expect(hasAnimation(l.id), l.id).toBe(true)
    if (chapterById(l.id)!.shot) expect(l.settings.map((s) => s.label)).toEqual(expect.arrayContaining(['Frame rate', 'Shutter', 'Focal length', 'Focus']))
    if (chapterById(l.id)!.section.id === 'A') for (const s of l.settings) if (s.status === 'confirmed') expect(s.source, s.note).toBeTruthy()
    if ('AB'.includes(chapterById(l.id)!.section.id)) expect([l.mode.why, ...l.setup, ...l.steps, ...l.mistakes].some((x) => /^Manual p\. /.test(x.source ?? '')), l.id).toBe(true)
  }
})

test('lessons follow the outline order', () => {
  const at = lessons.map((l) => allChapters.findIndex((c) => c.id === l.id))
  expect(at).toEqual([...at].sort((a, b) => a - b))
})

test('mistakes fill the two-column grid', () => {
  for (const l of lessons) expect(l.mistakes.length % 2, l.id).toBe(0)
})

test('modes follow the axes shown in the manual p. 48-49', () => {
  expect(MODES.PF.follows).toEqual(['pan'])
  expect(MODES.PTF.follows).toEqual(['pan', 'tilt'])
  expect(MODES.POV.follows).toEqual(['pan', 'tilt', 'roll'])
  expect(MODES.L.follows).toEqual([])
})
