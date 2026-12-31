import { useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { useRoute } from './lib/hooks'
import { Learn } from './screens/Learn'
import { LessonScreen } from './screens/Lesson'
import { ShotCard, Shots } from './screens/Shots'
import { Balance, ProfileEdit, ProfileUse } from './screens/Balance'
import { Me } from './screens/Me'
import { Paints } from './components/art/paints'
import { Icon, type IconName } from './components/ui'

const TABS: { id: string; label: string; icon: IconName }[] = [
  { id: 'learn', label: 'Learn', icon: 'learn' },
  { id: 'shots', label: 'Shots', icon: 'shots' },
  { id: 'balance', label: 'Balance', icon: 'balance' },
  { id: 'me', label: 'Me', icon: 'me' },
]

export function App() {
  const [page, id, sub] = useRoute()
  const { offlineReady: [offlineReady], needRefresh: [needRefresh, setNeedRefresh], updateServiceWorker } = useRegisterSW()
  // Ask Chrome not to clear profiles and badges when the phone runs low on space.
  useEffect(() => { void navigator.storage?.persist?.() }, [])

  return (
    <>
      <Paints />
      {needRefresh && (
        <div className="banner" role="status">
          <span>A new version is ready.</span>
          <button className="btn small" onClick={() => updateServiceWorker(true)}>Update</button>
          <button className="btn small ghost" onClick={() => setNeedRefresh(false)}>Later</button>
        </div>
      )}
      <main>
        {page === 'learn' && id ? <LessonScreen key={id} id={id} />
          : page === 'shots' && id ? <ShotCard key={id} id={id} />
          : page === 'shots' ? <Shots />
          : page === 'balance' && id && sub === 'use' ? <ProfileUse key={id} id={id} />
          : page === 'balance' && id ? <ProfileEdit key={id} id={id} />
          : page === 'balance' ? <Balance />
          : page === 'me' ? <Me justCached={offlineReady} />
          : <Learn />}
      </main>
      <nav className="tabs" aria-label="Main">
        {TABS.map((t) => (
          <a key={t.id} href={`#/${t.id}`} onClick={() => { if (page === t.id && !id) scrollTo({ top: 0, behavior: 'smooth' }) }} aria-current={page === t.id ? 'page' : undefined}>
            <Icon name={t.icon} /><span>{t.label}</span>
          </a>
        ))}
      </nav>
    </>
  )
}
