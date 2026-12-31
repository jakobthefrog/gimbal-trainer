import { Art } from '../components/Art'
import { JumpBar } from '../components/JumpBar'
import { LessonCard } from '../components/LessonCard'
import { Icon, TopBar } from '../components/ui'
import { lessonById, lessons } from '../content/lessons'
import { chapterById, sections } from '../content/sections'
import { listBadges, type Badge } from '../lib/db'
import { useStored } from '../lib/hooks'

const jumps = sections.map((s) => ({ id: s.id, label: s.nav }))

// Remembered between visits, so the page has its final height at once and your place in it is kept.
let known: Badge[] | undefined
const load = async () => (known = await listBadges())

export function Learn() {
  const { data = known } = useStored(load)
  const badges = data
  const done = new Set(badges?.map((b) => b.lessonId))
  const next = lessons.find((l) => !done.has(l.id))
  const chapter = next && chapterById(next.id)

  return (
    <div className="home">
      <TopBar title="Learn">
        <a className={`badgecount${done.size ? '' : ' none'}`} href="#/me" aria-label={`Badges earned: ${done.size}`}><span className="stamp tiny"><Icon name="check" /></span>{done.size}</a>
      </TopBar>
      {/* Keeps its space while badges load, so the page does not jump. */}
      {chapter ? (
        <a className="nextcard" href={`#/learn/${chapter.id}`} style={badges ? undefined : { visibility: 'hidden' }}>
          <Art id={chapter.id} section={chapter.section.id} wide />
          <span className="nexttext"><span className="grow"><small>Next lesson</small><strong>{chapter.title}</strong></span><Icon name="next" /></span>
        </a>
      ) : <div className="allclear"><strong>Every finished lesson is done.</strong><p>New ones appear here when they are ready.</p></div>}

      <JumpBar items={jumps} />

      {sections.map((s) => (
        <section key={s.id} id={`section-${s.id}`} className="lsection">
          <header>
            <div className="grow"><h2>{s.title}</h2><p>{s.summary}</p></div>
            <span className="count" aria-label={`${s.chapters.filter((c) => done.has(c.id)).length} of ${s.chapters.length} badges`}>{s.chapters.filter((c) => done.has(c.id)).length}/{s.chapters.length}</span>
          </header>
          <ul className="cards">
            {s.chapters.map((c) => <LessonCard key={c.id} chapter={c} section={s.id} to="learn" earned={done.has(c.id) && !!lessonById(c.id)} />)}
          </ul>
        </section>
      ))}
    </div>
  )
}
