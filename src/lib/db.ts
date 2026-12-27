import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

export type AxisPhoto = 'tilt' | 'roll' | 'pan'

/** Axis readings are text: write them exactly as the scale shows. Units are not confirmed. */
export type Profile = {
  id: string
  name: string
  camera: string
  lens: string
  focalLength: string
  platePosition: string
  accessories: string
  orientation: 'horizontal' | 'vertical'
  tiltVertical: string
  tiltHorizontal: string
  roll: string
  pan: string
  photos: Partial<Record<AxisPhoto, Blob>>
  notes: string
  createdAt: string
  updatedAt: string | null
}

export type Badge = { lessonId: string; earnedAt: string }
export type Clip = { lessonId: string; blob: Blob; addedAt: string }

interface TrainerDB extends DBSchema {
  profiles: { key: string; value: Profile }
  badges: { key: string; value: Badge }
  clips: { key: string; value: Clip }
}

export function emptyProfile(id: string, over: Partial<Profile> = {}): Profile {
  return {
    id, name: 'New profile', camera: '', lens: '', focalLength: '', platePosition: '', accessories: '',
    orientation: 'horizontal', tiltVertical: '', tiltHorizontal: '', roll: '', pan: '',
    photos: {}, notes: '', createdAt: new Date().toISOString(), updatedAt: null, ...over,
  }
}

let dbp: Promise<IDBPDatabase<TrainerDB>> | undefined
const db = () =>
  (dbp ??= openDB<TrainerDB>('gimbal-trainer', 1, {
    upgrade(d) {
      const profiles = d.createObjectStore('profiles', { keyPath: 'id' })
      d.createObjectStore('badges', { keyPath: 'lessonId' })
      d.createObjectStore('clips', { keyPath: 'lessonId' })
      // Two empty starting profiles. The axis numbers are Jakob's to fill in.
      profiles.add(emptyProfile('r5', { name: 'R5 + 24-105 f/4', camera: 'Canon EOS R5', lens: '24-105mm f/4' }))
      profiles.add(emptyProfile('phone', { name: 'Phone', camera: 'Google Pixel 9a' }))
    },
  }))

export const listProfiles = async () =>
  (await (await db()).getAll('profiles')).sort((a, b) => a.createdAt.localeCompare(b.createdAt) || b.id.localeCompare(a.id))
export const getProfile = async (id: string) => (await db()).get('profiles', id)
export const saveProfile = async (p: Profile) => { await (await db()).put('profiles', p) }
export const deleteProfile = async (id: string) => { await (await db()).delete('profiles', id) }

export const listBadges = async () => (await db()).getAll('badges')
export const earnBadge = async (lessonId: string) => {
  await (await db()).put('badges', { lessonId, earnedAt: new Date().toISOString() })
}
export const removeBadge = async (lessonId: string) => { await (await db()).delete('badges', lessonId) }

export const listClips = async () => (await db()).getAll('clips')
export const getClip = async (lessonId: string) => (await db()).get('clips', lessonId)
export const saveClip = async (lessonId: string, blob: Blob) => {
  await (await db()).put('clips', { lessonId, blob, addedAt: new Date().toISOString() })
}
export const deleteClip = async (lessonId: string) => { await (await db()).delete('clips', lessonId) }

/** Writes a whole backup in one transaction, so a failure changes nothing. */
export async function restore(profiles: Profile[], badges: Badge[]) {
  const tx = (await db()).transaction(['profiles', 'badges'], 'readwrite')
  for (const p of profiles) tx.objectStore('profiles').put(p)
  for (const b of badges) tx.objectStore('badges').put(b)
  await tx.done
}
