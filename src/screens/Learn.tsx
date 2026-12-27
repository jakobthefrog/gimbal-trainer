import { Icon, TopBar } from '../components/ui'
import { lessonById, lessons } from '../content/lessons'
import { sections } from '../content/sections'
import { listBadges } from '../lib/db'
import { useStored } from '../lib/hooks'

export function Learn() {
  const { data: badges = [] } = useStored(listBadges)
  const done = new Set(badges.map((b) => b.lessonId))
  const next = lessons.find((l) => !done.has(l.id))
  const nextTitle = next && sections.flatMap((s) => s.chapters).find((c) => c.id === next.id)?.title
  return (
    <>
      <TopBar title="Learn" />
      {next && <a className="hero" href={`#/learn/${next.id}`}><small>Next lesson</small><strong>{nextTitle}</strong><Icon name="next" /></a>}
      {sections.map((s) => {
        const ready = s.chapters.filter((c) => lessonById(c.id)).length
        const earned = s.chapters.filter((c) => done.has(c.id)).length
        return (
          <details key={s.id} className="section" open={ready > 0}>
            <summary>
              <span className="grow"><strong>{s.title}</strong><small>{s.summary}</small></span>
              <span className="count">{earned}/{s.chapters.length}</span>
            </summary>
            <ol>
              {s.chapters.map((c) => (
                <li key={c.id}>
                  {lessonById(c.id)
                    ? <a href={`#/learn/${c.id}`}><span className="grow">{c.title}</span>{done.has(c.id) ? <span className="done"><Icon name="check" />Done</span> : <Icon name="next" />}</a>
                    : <div className="soon"><span className="grow">{c.title}</span><small>Not ready</small></div>}
                </li>
              ))}
            </ol>
          </details>
        )
      })}
    </>
  )
}
