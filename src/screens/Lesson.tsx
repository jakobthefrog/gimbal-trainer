import { useState } from 'react'
import { Art } from '../components/Art'
import { PushInAnimation } from '../components/PushInAnimation'
import { SettingsCard } from '../components/SettingsCard'
import { ShotMedia } from '../components/ShotMedia'
import { Icon, StatusTag, TopBar } from '../components/ui'
import { lessonById } from '../content/lessons'
import { chapterById } from '../content/sections'
import { earnBadge, listBadges, removeBadge } from '../lib/db'
import { useStored } from '../lib/hooks'

export function LessonScreen({ id }: { id: string }) {
  const lesson = lessonById(id)
  const chapter = chapterById(id)
  const { data: badges = [], reload } = useStored(listBadges)
  const [passed, setPassed] = useState<number[]>([])
  if (!chapter) return <TopBar title="Lesson not found" back="#/learn" />
  if (!lesson) return <><TopBar title={chapter.title} back="#/learn" /><div className="artframe"><Art id={id} section={chapter.section.id} /></div><p className="lead">This lesson is not written yet.</p></>
  const badge = badges.find((b) => b.lessonId === id)
  const left = lesson.practice.pass.length - passed.length

  return (
    <article className="lesson">
      <TopBar title={chapter.title} back="#/learn" />
      <section>
        <h2>End result</h2>
        <p className="lead">{lesson.endResult}</p>
        <ShotMedia lesson={lesson} />
      </section>
      <section><h2>When to use it</h2><ul>{lesson.when.map((w) => <li key={w}>{w}</li>)}</ul></section>
      <section>
        <h2>Gimbal setup</h2>
        <div className="mode"><b>{lesson.mode.short}</b><div><strong>{lesson.mode.name}</strong><p>{lesson.mode.why.text}</p><StatusTag status={lesson.mode.why.status} />{lesson.mode.why.source && <small>{lesson.mode.why.source}</small>}</div></div>
        <ul className="facts">{lesson.setup.map((f) => <li key={f.text}>{f.text} <StatusTag status={f.status} />{f.source && <small>{f.source}</small>}</li>)}</ul>
      </section>
      <section><h2>R5 settings</h2><SettingsCard settings={lesson.settings} /></section>
      <section>
        <h2>How to do it</h2>
        <PushInAnimation />
        <ol className="steps">{lesson.steps.map((s) => <li key={s.title}><strong>{s.title}</strong><p>{s.text}</p></li>)}</ol>
      </section>
      <section>
        <h2>Common mistakes</h2>
        {lesson.mistakes.map((m) => <div className="mistake" key={m.sign}><strong>{m.sign}</strong><p>{m.fix}</p></div>)}
      </section>
      <section>
        <h2>Practice</h2>
        <p className="lead">{lesson.practice.task}</p>
        {badge ? (
          <div className="badge big"><span className="stamp"><Icon name="check" /></span><div><strong>{lesson.badge}</strong><p>Earned {new Date(badge.earnedAt).toLocaleDateString()}</p>
            <button className="link" onClick={async () => { if (confirm('Remove this badge and practise again?')) { await removeBadge(id); setPassed([]); await reload() } }}>Practise again</button></div></div>
        ) : (
          <>
            <p>You pass when:</p>
            {lesson.practice.pass.map((c, i) => (
              <label className="checkrow" key={c}>
                <input type="checkbox" checked={passed.includes(i)} onChange={() => setPassed(passed.includes(i) ? passed.filter((x) => x !== i) : [...passed, i])} />
                <span>{c}</span>
              </label>
            ))}
            <button className="btn wide" disabled={left > 0} onClick={async () => { await earnBadge(id); await reload() }}>
              {left > 0 ? `Tick ${left} more to finish` : 'Mark complete'}
            </button>
          </>
        )}
      </section>
      {chapter.shot && <a className="btn wide ghost" href={`#/shots/${id}`}>Open the field card</a>}
    </article>
  )
}
