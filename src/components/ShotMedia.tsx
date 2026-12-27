import { useState } from 'react'
import type { Lesson } from '../content/types'
import { deleteClip, getClip, saveClip } from '../lib/db'
import { useBlobUrl, useStored } from '../lib/hooks'

const MAX_MB = 200

/** The finished effect: Jakob's own clip first, then a bundled clip, then a clear "missing" marker. */
export function ShotMedia({ lesson }: { lesson: Lesson }) {
  const { data: own, reload } = useStored(() => getClip(lesson.id), [lesson.id])
  const [error, setError] = useState('')
  const url = useBlobUrl(own?.blob)
  const src = url ?? (lesson.clip ? import.meta.env.BASE_URL + lesson.clip : undefined)

  async function add(file?: File) {
    if (!file) return
    setError('')
    if (file.size > MAX_MB * 1e6) { setError(`That clip is over ${MAX_MB} MB. Trim it to 5 to 10 seconds first.`); return }
    try { await saveClip(lesson.id, file); await reload() } catch { setError('The clip could not be saved. Check the free space on your phone.') }
  }

  return (
    <div className="media">
      {src ? <video src={src} autoPlay muted loop playsInline controls />
        : <div className="missing"><strong>Clip missing</strong><span>The animation below shows the move for now.</span></div>}
      <div className="row">
        <label className="btn small ghost">
          {own ? 'Replace my clip' : 'Use my own clip'}
          <input className="hidden" type="file" accept="video/*" onChange={(e) => { void add(e.target.files?.[0]); e.target.value = '' }} />
        </label>
        {own && <button className="btn small ghost" onClick={async () => { if (confirm('Remove your clip from this lesson? The original in your gallery is not touched.')) { await deleteClip(lesson.id); await reload() } }}>Remove</button>}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  )
}
