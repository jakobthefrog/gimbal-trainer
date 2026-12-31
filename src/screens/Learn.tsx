import { Art } from '../components/Art'
import { JumpBar } from '../components/JumpBar'
import { LessonCard } from '../components/LessonCard'
import { Eyebrow, Icon, TopBar } from '../components/ui'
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
      <TopBar title="Gimbal Trainer">
        <a className={`badgecount${done.size ? '' : ' none'}`} href="#/me" aria-label={`Badges earned: ${done.size}`}><span className="stamp tiny"><Icon name="check" /></span>{done.size}</a>
      </TopBar>
      <JumpBar items={jumps} />
      {/* Keeps its space while badges load, so the page does not jump. */}
      {next && chapter ? (
        <a className="feature" href={`#/learn/${chapter.id}`} style={badges ? undefined : { visibility: 'hidden' }}>
          <span className="cover"><Art id={chapter.id} section={chapter.section.id} />
            <span className="over"><b className="pill">Next lesson</b><strong>{chapter.title}</strong><small>{chapter.section.title}</small></span></span>
          <span className="caption">{next.endResult}</span>
        </a>
      ) : <div className="allclear"><strong>Every finished lesson is done.</strong><p>New ones appear here when they are ready.</p></div>}

      {sections.map((s, i) => {
        const n = s.chapters.filter((c) => done.has(c.id)).length
        return (
          <section key={s.id} id={`section-${s.id}`} className="lsection">
            <header>
              <Eyebrow>{`0${i + 1} / ${n} of ${s.chapters.length} badges`}</Eyebrow>
              <h2>{s.title}</h2><p>{s.summary}</p>
            </header>
            <ul className="cards">
              {s.chapters.map((c) => <LessonCard key={c.id} chapter={c} section={s.id} to="learn" earned={done.has(c.id) && !!lessonById(c.id)} />)}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
