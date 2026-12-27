import 'fake-indexeddb/auto'
import { expect, test } from 'vitest'
import { exportBackup, parseBackup } from './backup'
import { earnBadge, getProfile, listBadges, listProfiles, restore, saveProfile } from './db'

test('starts with two profiles and no axis numbers', async () => {
  const ps = await listProfiles()
  expect(ps.map((p) => p.id)).toEqual(['r5', 'phone'])
  for (const p of ps) expect([p.tiltVertical, p.tiltHorizontal, p.roll, p.pan]).toEqual(['', '', '', ''])
})

test('a backup brings back numbers, photos and badges', async () => {
  const p = (await getProfile('r5'))!
  await saveProfile({ ...p, roll: 'test A', photos: { roll: new Blob([new Uint8Array([1, 2, 255])], { type: 'image/jpeg' }) } })
  await earnBadge('push-in')
  const file = await exportBackup()
  await saveProfile({ ...p, roll: '' })
  const b = parseBackup(file)
  await restore(b.profiles, b.badges)
  const back = b.profiles.find((x) => x.id === 'r5')!
  expect((await getProfile('r5'))!.roll).toBe('test A')
  expect([...new Uint8Array(await back.photos.roll!.arrayBuffer())]).toEqual([1, 2, 255])
  expect((await listBadges()).map((x) => x.lessonId)).toEqual(['push-in'])
})

test('rejects files that are not backups', () => {
  expect(() => parseBackup('nope')).toThrow(/not a Gimbal Trainer backup/)
  expect(() => parseBackup('{"a":1}')).toThrow(/not a Gimbal Trainer backup/)
  expect(() => parseBackup('{"format":"gimbal-trainer-backup","version":1,"profiles":[{}]}')).toThrow(/damaged/)
})
