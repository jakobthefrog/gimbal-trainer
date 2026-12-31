import { useEffect, useRef, useState } from 'react'
import { Art } from '../components/Art'
import { Icon, Notice, TopBar } from '../components/ui'
import { balanceSteps } from '../content/balance'
import { deleteProfile, emptyProfile, getProfile, listProfiles, saveProfile, type AxisPhoto, type Profile } from '../lib/db'
import { shrinkPhoto, useBlobUrl, useStored } from '../lib/hooks'

const filled = (p: Profile) => balanceSteps.filter((s) => p[s.field].trim()).length

export function Balance() {
  const { data: profiles, error } = useStored(listProfiles)
  return (
    <>
      <TopBar title="Balance" />
      {error && <Notice title="Profiles could not be opened">{error}</Notice>}
      <ul className="list">
        {profiles?.map((p) => (
          <li key={p.id} className="profile">
            <a className="cover" href={`#/balance/${p.id}`} aria-hidden="true" tabIndex={-1}><Art id={/phone|pixel/i.test(`${p.name} ${p.camera}`) ? 'mount-phone' : 'balance-tilt'} section="A" /></a>
            <a href={`#/balance/${p.id}`}><span className="grow"><strong>{p.name || 'Unnamed profile'}</strong><small>{[p.camera, p.lens].filter(Boolean).join(', ')}</small></span><span className="count">{filled(p)} of 4</span></a>
            {filled(p) > 0 ? <a className="btn wide" href={`#/balance/${p.id}/use`}>Set up with these numbers</a>
              : <a className="btn wide ghost" href={`#/balance/${p.id}`}>Add your numbers</a>}
          </li>
        ))}
      </ul>
      <button className="btn wide ghost" onClick={async () => { const id = crypto.randomUUID(); await saveProfile(emptyProfile(id)); location.hash = `#/balance/${id}` }}>New profile</button>
      <Notice title="3D gimbal: photos needed">The model comes after your close-up photos of each number scale, so the markings match your gimbal.</Notice>
    </>
  )
}

export function ProfileEdit({ id }: { id: string }) {
  const [p, setP] = useState<Profile | null>()
  const [error, setError] = useState('')
  const latest = useRef<Profile>(undefined)
  useEffect(() => { getProfile(id).then((x) => { latest.current = x; setP(x ?? null) }, () => setError('This profile could not be opened.')) }, [id])
  if (p === undefined) return <><TopBar title="Profile" back="#/balance" />{error && <p className="error">{error}</p>}</>
  if (p === null) return <><TopBar title="Profile not found" back="#/balance" /></>

  // Saves on every change, so nothing is lost if the phone locks mid-edit.
  const set = (change: Partial<Profile>) => {
    const next = { ...latest.current!, ...change, updatedAt: new Date().toISOString() }
    latest.current = next
    setP(next)
    saveProfile(next).then(() => setError(''), () => setError('Not saved. Check the free space on your phone.'))
  }
  const text = (key: 'name' | 'camera' | 'lens' | 'focalLength' | 'platePosition' | 'accessories', label: string, hint = '') => (
    <label className="field"><span>{label}</span><input value={p[key]} placeholder={hint} onChange={(e) => set({ [key]: e.target.value })} /></label>
  )

  return (
    <>
      <TopBar title={p.name || 'Unnamed profile'} back="#/balance" />
      {error && <p className="error" role="alert">{error}</p>}
      <h2>Axis numbers</h2>
      <p>Write each reading exactly as the arm shows it. No scale on an arm? Measure it and add the unit.</p>
      <div className="axes">
        {balanceSteps.map((s) => (
          <label className={`axis ${s.axis}`} key={s.field}><span>{s.title}</span>
            <input value={p[s.field]} placeholder="Not set" autoComplete="off" onChange={(e) => set({ [s.field]: e.target.value })} /></label>
        ))}
      </div>
      <h2>Photos</h2>
      <div className="photos">
        {(['tilt', 'roll', 'pan'] as AxisPhoto[]).map((k) => (
          <PhotoSlot key={k} name={k} blob={p.photos[k]}
            onPick={async (f) => { try { const b = await shrinkPhoto(f); set({ photos: { ...latest.current!.photos, [k]: b } }) } catch { setError('That photo could not be read. Try another one.') } }}
            onRemove={() => { const { [k]: _, ...rest } = latest.current!.photos; set({ photos: rest }) }} />
        ))}
      </div>
      <h2>Setup</h2>
      {text('name', 'Name')}
      {text('camera', 'Camera')}
      {text('lens', 'Lens')}
      {text('focalLength', 'Balanced at focal length', 'For example 35mm')}
      {text('platePosition', 'Quick-release plate position')}
      {text('accessories', 'Accessories attached', 'Filter, microphone')}
      <div className="field"><span>Orientation</span>
        <div className="seg" role="group" aria-label="Orientation">
          {(['horizontal', 'vertical'] as const).map((o) => <button key={o} aria-pressed={p.orientation === o} onClick={() => set({ orientation: o })}>{o === 'horizontal' ? 'Horizontal' : 'Vertical'}</button>)}
        </div>
      </div>
      <label className="field"><span>Notes</span><textarea rows={3} value={p.notes} onChange={(e) => set({ notes: e.target.value })} /></label>
      <p><small>{p.updatedAt ? `Saved ${new Date(p.updatedAt).toLocaleString()}` : 'Changes save as you type.'}</small></p>
      {filled(p) > 0 && <a className="btn wide" href={`#/balance/${id}/use`}>Set up with these numbers</a>}
      <button className="btn wide danger" onClick={async () => { if (confirm(`Delete "${p.name}" with its numbers and photos? This cannot be undone.`)) { await deleteProfile(id); location.hash = '#/balance' } }}>Delete profile</button>
    </>
  )
}

function PhotoSlot({ name, blob, onPick, onRemove }: { name: string; blob?: Blob; onPick: (f: File) => void; onRemove: () => void }) {
  const url = useBlobUrl(blob)
  return (
    <div className="photo">
      <label>{url ? <img src={url} alt={`${name} arm`} /> : <span>Add photo</span>}
        <input className="hidden" type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) onPick(f); e.target.value = '' }} />
      </label>
      <div className="row"><small>{name[0].toUpperCase() + name.slice(1)} arm</small>{url && <button className="link" onClick={() => { if (confirm('Remove this photo from the profile?')) onRemove() }}>Remove</button>}</div>
    </div>
  )
}

export function ProfileUse({ id }: { id: string }) {
  const { data: p, error } = useStored(() => getProfile(id), [id])
  const [i, setI] = useState(0)
  const step = balanceSteps[i]
  const url = useBlobUrl(step && p?.photos[step.photo])
  if (!p) return <><TopBar title="Set up" back="#/balance" />{error && <p className="error">{error}</p>}</>

  if (!step) return (
    <article className="use">
      <TopBar title="Before you power on" back="#/balance" />
      <ul className="facts">
        <li>Unlock all three motor locks. <small>Manual p. 26</small></li>
        <li>Hold the power button for 3 seconds. <small>Manual p. 26</small></li>
        <li>Check M. Balance on the touchscreen: green means balanced. <small>Manual p. 44</small></li>
        <li>If it vibrates, open M. Strength and tap Auto Calibration. <small>Manual p. 27</small></li>
      </ul>
      <p>Moved an arm to get it right? Update the number so next time is closer.</p>
      <a className="btn wide" href="#/balance">Done</a>
      <a className="btn wide ghost" href={`#/balance/${id}`}>Update numbers</a>
    </article>
  )

  return (
    <article className="use">
      <TopBar title={`${i + 1} of 4: ${step.title}`} back={`#/balance`} />
      {i === 0 && <p>First, power on the camera{p.focalLength ? ` and set the lens to ${p.focalLength}` : ' and set your usual focal length'}. Balance in {p.orientation} position.</p>}
      <div className={`reading ${step.axis}`}><small>Your number</small><strong>{p[step.field].trim() || 'Not set'}</strong></div>
      {!p[step.field].trim() && <p>No number saved for this axis. Adjust until it holds still, then save the reading.</p>}
      <p className="lead">{step.move}</p>
      {url && <img className="armphoto" src={url} alt={`Your ${step.photo} arm`} />}
      <div className="mistake"><strong>Balanced when</strong><p>{step.check}</p><p>{step.after} <small>{step.source}</small></p></div>
      <button className="btn wide" onClick={() => { setI(i + 1); scrollTo(0, 0) }}><Icon name="check" /> It holds still</button>
      {i > 0 && <button className="btn wide ghost" onClick={() => setI(i - 1)}>Previous axis</button>}
    </article>
  )
}
