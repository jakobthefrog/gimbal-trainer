import { useEffect, useState } from 'react'
import { Art } from '../components/Art'
import { LessonCard } from '../components/LessonCard'
import { Icon, TopBar } from '../components/ui'
import { lessonById, lessons } from '../content/lessons'
import { chapterById, sections } from '../content/sections'
import { listBadges, type Badge } from '../lib/db'
import { useStored } from '../lib/hooks'

// Remembered between visits, so the page has its final height at once and your place in it is kept.
let known: Badge[] | undefined
const load = async () => (known = await listBadges())

export function Learn() {
  const { data = known } = useStored(load)
  const badges = data
  const done = new Set(badges?.map((b) => b.lessonId))
  const next = lessons.find((l) => !done.has(l.id))
  const chapter = next && chapterById(next.id)
  const here = useCurrentSection()

  return (
    <div className="home">
      <TopBar title="Learn">
        <a className={`badgecount${done.size ? '' : ' none'}`} href="#/me" aria-label={`${done.size} badges earned`}><span className="stamp tiny"><Icon name="check" /></span>{done.size}</a>
      </TopBar>
      {/* Keeps its space while badges load, so the page does not jump. */}
      {chapter ? (
        <a className="nextcard" href={`#/learn/${chapter.id}`} style={badges ? undefined : { visibility: 'hidden' }}>
          <Art id={chapter.id} section={chapter.section.id} wide />
          <span className="nexttext"><span className="grow"><small>Next lesson</small><strong>{chapter.title}</strong></span><Icon name="next" /></span>
        </a>
      ) : <div className="allclear"><strong>Every finished lesson is done.</strong><p>New ones appear here when they are ready.</p></div>}

      <nav className="jump" aria-label="Sections">
        {sections.map((s) => (
          <button key={s.id} aria-current={here === s.id || undefined}
            onClick={() => document.getElementById(`section-${s.id}`)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>{s.nav}</button>
        ))}
      </nav>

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

/** Which section is under the sticky bar, so its button can be highlighted and kept in view. */
function useCurrentSection() {
  const [here, setHere] = useState(sections[0].id)
  useEffect(() => {
    const on = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const s = atEnd ? sections.at(-1) : sections.findLast((x) => (document.getElementById(`section-${x.id}`)?.getBoundingClientRect().top ?? 1e9) < 140)
      setHere((s ?? sections[0]).id)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const b = document.querySelector<HTMLElement>('.jump [aria-current]')
    if (b?.parentElement) b.parentElement.scrollLeft = b.offsetLeft - 60
  }, [here])
  return here
}
