import { useState } from 'react'
import { Icon, TopBar } from '../components/ui'
import { lessonById, lessons } from '../content/lessons'
import { chapterById } from '../content/sections'
import { exportBackup, parseBackup } from '../lib/backup'
import { listBadges, listClips, listProfiles, restore } from '../lib/db'
import { useBlobUrl, useStored } from '../lib/hooks'

async function storageState() {
  const [persisted, reg, est] = await Promise.all([
    navigator.storage?.persisted?.() ?? false,
    navigator.serviceWorker?.getRegistration(),
    navigator.storage?.estimate?.(),
  ])
  return { persisted, offline: !!reg?.active, used: est?.usage ?? 0 }
}

export function Me({ justCached }: { justCached: boolean }) {
  const { data: badges = [], reload } = useStored(listBadges)
  const { data: clips = [] } = useStored(listClips)
  const { data: state, reload: recheck } = useStored(storageState, [justCached])
  const [msg, setMsg] = useState('')

  async function save() {
    try {
      const url = URL.createObjectURL(new Blob([await exportBackup()], { type: 'application/json' }))
      const a = document.createElement('a')
      a.href = url; a.download = `gimbal-trainer-${new Date().toISOString().slice(0, 10)}.json`; a.click()
      setTimeout(() => URL.revokeObjectURL(url), 60_000)
      setMsg('Backup saved to your downloads. Keep a copy somewhere other than this phone.')
    } catch { setMsg('The backup could not be made. Check the free space on your phone.') }
  }
  async function load(file?: File) {
    if (!file) return
    try {
      const b = parseBackup(await file.text())
      const here = new Set((await listProfiles()).map((p) => p.id))
      const over = b.profiles.filter((p) => here.has(p.id)).map((p) => p.name)
      if (over.length && !confirm(`This replaces ${over.join(' and ')} on this phone with the version in the backup. Continue?`)) return
      await restore(b.profiles, b.badges)
      await reload()
      setMsg(`Restored ${b.profiles.length} profiles and ${b.badges.length} badges.`)
    } catch (e) { setMsg(e instanceof Error ? e.message : 'The backup could not be read.') }
  }

  return (
    <>
      <TopBar title="Me" />
      <dl className="stats">{[[badges.length, 'Badges'], [lessons.length, 'Lessons ready'], [clips.length, 'My clips']].map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
      <h2>Badges</h2>
      <div className="badgegrid">{lessons.map((l) => {
        const b = badges.find((x) => x.lessonId === l.id)
        const c = chapterById(l.id)
        return <a className={b ? '' : 'locked'} href={`#/learn/${l.id}`} key={l.id}><span className="stamp">{b && <Icon name="check" />}</span><strong>{l.badge}</strong><small>{b ? new Date(b.earnedAt).toLocaleDateString() : c?.short ?? c?.title}</small></a>
      })}</div>
      <h2>My clips</h2>
      {clips.length ? clips.map((c) => <OwnClip key={c.lessonId} blob={c.blob} title={chapterById(c.lessonId)?.title ?? c.lessonId} href={lessonById(c.lessonId) ? `#/learn/${c.lessonId}` : undefined} />)
        : <p>None yet. Open a lesson and tap "Use my own clip".</p>}
      <h2>Backup</h2>
      <p>Saves your profiles, their photos and your badges in one file. Clips are not included.</p>
      <button className="btn wide" onClick={() => void save()}>Save a backup</button>
      <label className="btn wide ghost">Restore a backup<input className="hidden" type="file" accept="application/json,.json" onChange={(e) => { void load(e.target.files?.[0]); e.target.value = '' }} /></label>
      {msg && <p role="status">{msg}</p>}
      <h2>Offline</h2>
      {state && <ul className="facts">
        <li>{state.offline ? 'Ready to use without a connection.' : 'Not stored for offline use yet. Keep the app open while online.'}</li>
        <li>{state.persisted ? 'Your data is protected from automatic clean-up.' : <>Chrome may clear your data if space runs low. Install the app, then <button className="link" onClick={async () => { await navigator.storage?.persist?.(); await recheck() }}>protect it</button>.</>}</li>
        <li>{(state.used / 1e6).toFixed(1)} MB used</li>
      </ul>}
    </>
  )
}

function OwnClip({ blob, title, href }: { blob: Blob; title: string; href?: string }) {
  const url = useBlobUrl(blob)
  return <div className="media">{url && <video src={url} muted playsInline controls />}<a href={href}>{title}</a></div>
}
