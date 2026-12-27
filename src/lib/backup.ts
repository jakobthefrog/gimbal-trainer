import { emptyProfile, listBadges, listProfiles, type AxisPhoto, type Badge, type Profile } from './db'

const FORMAT = 'gimbal-trainer-backup'
const PHOTO_KEYS: AxisPhoto[] = ['tilt', 'roll', 'pan']
const TEXT_KEYS = [
  'name', 'camera', 'lens', 'focalLength', 'platePosition', 'accessories',
  'tiltVertical', 'tiltHorizontal', 'roll', 'pan', 'notes',
] as const

async function blobToDataUrl(blob: Blob): Promise<string> {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  let s = ''
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return `data:${blob.type || 'image/jpeg'};base64,${btoa(s)}`
}

function dataUrlToBlob(url: string): Blob {
  const m = /^data:(image\/[\w.+-]+);base64,([A-Za-z0-9+/=]+)$/.exec(url)
  if (!m) throw new Error('A photo in this backup is damaged.')
  return new Blob([Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0))], { type: m[1] })
}

export async function exportBackup(): Promise<string> {
  const profiles = await Promise.all(
    (await listProfiles()).map(async (p) => {
      const photos: Record<string, string> = {}
      for (const k of PHOTO_KEYS) { const b = p.photos[k]; if (b) photos[k] = await blobToDataUrl(b) }
      return { ...p, photos }
    }),
  )
  return JSON.stringify({ format: FORMAT, version: 1, exportedAt: new Date().toISOString(), profiles, badges: await listBadges() })
}

/** Checks a backup completely before anything is written. */
export function parseBackup(text: string): { profiles: Profile[]; badges: Badge[] } {
  let raw: any
  try { raw = JSON.parse(text) } catch { throw new Error('This file is not a Gimbal Trainer backup.') }
  if (raw?.format !== FORMAT || !Array.isArray(raw.profiles)) throw new Error('This file is not a Gimbal Trainer backup.')
  if (raw.version !== 1) throw new Error('This backup is from a newer version. Update the app first.')
  const profiles = raw.profiles.map((r: any): Profile => {
    if (typeof r?.id !== 'string' || !r.id) throw new Error('A profile in this backup is damaged.')
    const p = emptyProfile(r.id)
    for (const k of TEXT_KEYS) if (typeof r[k] === 'string') p[k] = r[k]
    if (r.orientation === 'vertical') p.orientation = 'vertical'
    if (typeof r.createdAt === 'string') p.createdAt = r.createdAt
    if (typeof r.updatedAt === 'string') p.updatedAt = r.updatedAt
    for (const k of PHOTO_KEYS) if (typeof r.photos?.[k] === 'string') p.photos[k] = dataUrlToBlob(r.photos[k])
    return p
  })
  const badges = (Array.isArray(raw.badges) ? raw.badges : [])
    .filter((b: any) => typeof b?.lessonId === 'string' && typeof b?.earnedAt === 'string')
    .map((b: any): Badge => ({ lessonId: b.lessonId, earnedAt: b.earnedAt }))
  return { profiles, badges }
}
