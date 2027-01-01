import { useState } from 'react'
import { ShotAnimation } from '../components/ShotAnimation'
import { LessonCard } from '../components/LessonCard'
import { Eyebrow, TopBar } from '../components/ui'
import { lessonById } from '../content/lessons'
import { allChapters, chapterById } from '../content/sections'
import { listBadges } from '../lib/db'
import { useStored } from '../lib/hooks'

const shots = allChapters.filter((c) => c.shot).map((c) => ({ ...c, lesson: lessonById(c.id) }))
const levels = ['Beginner', 'Intermediate', 'Advanced']
const ready = shots.flatMap((s) => (s.lesson ? [s.lesson] : []))
const modes = [...new Set(ready.map((l) => l.mode.name))]
const uses = [...new Set(ready.flatMap((l) => l.uses))]

export function Shots() {
  const { data: badges = [] } = useStored(listBadges)
  const done = new Set(badges.map((b) => b.lessonId))
  const [q, setQ] = useState('')
  const [level, setLevel] = useState('')
  const [mode, setMode] = useState('')
  const [use, setUse] = useState('')
  const hits = shots.filter((s) =>
    `${s.title} ${s.short ?? ''}`.toLowerCase().includes(q.trim().toLowerCase()) && (!level || s.section.difficulty === level) &&
    (!mode || s.lesson?.mode.name === mode) && (!use || s.lesson?.uses.includes(use)))
  const pick = (label: string, value: string, set: (v: string) => void, all: string, options: string[]) => (
    <select aria-label={label} value={value} onChange={(e) => set(e.target.value)}>
      <option value="">{all}</option>{options.map((o) => <option key={o}>{o}</option>)}
    </select>
  )
  return (
    <div className="home">
      <TopBar title="Shots" />
      <input className="search" type="search" placeholder="Find a shot" aria-label="Find a shot" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="pills" role="group" aria-label="Level">
        {['', ...levels].map((l) => <button key={l} aria-pressed={level === l} onClick={() => setLevel(l)}>{l || 'All'}</button>)}
      </div>
      <div className="filters">
        {pick('Mode', mode, setMode, 'Any mode', modes)}
        {pick('Use', use, setUse, 'Any use', uses)}
      </div>
      {levels.map((l) => {
        const group = hits.filter((s) => s.section.difficulty === l)
        return group.length > 0 && (
          <section key={l} className="lsection">
            <header><Eyebrow>{`${group.length} ${group.length === 1 ? 'shot' : 'shots'}`}</Eyebrow><h2>{l}</h2></header>
            <ul className="cards two">
              {group.map((s) => <LessonCard key={s.id} chapter={s} section={s.section.id} to="shots" earned={done.has(s.id) && !!s.lesson} mode={s.lesson?.mode.short} />)}
            </ul>
          </section>
        )
      })}
      {!hits.length && <p>No shots match. Clear a filter to see more.</p>}
    </div>
  )
}

/** One screen for the field: no scrolling on a Pixel 9a. */
export function ShotCard({ id }: { id: string }) {
  const lesson = lessonById(id)
  const chapter = chapterById(id)
  if (!lesson || !chapter) return <><TopBar title="Not ready yet" back="#/shots" /><p>This shot has not been written yet.</p></>
  const setting = (l: string) => lesson.settings.find((s) => s.label === l)
  return (
    <article className="card">
      <TopBar title={chapter.short ?? chapter.title} back="#/shots"><b className="modechip">{lesson.mode.short}</b></TopBar>
      <ShotAnimation id={id} compact />
      <div className="quick">
        {['Frame rate', 'Shutter', 'Focal length', 'Focus'].map(setting).map((s) => s && (
          <div key={s.label}><small>{s.label}{s.status !== 'confirmed' && '*'}</small><strong>{s.value}</strong></div>
        ))}
      </div>
      <ol className="steps">{lesson.keySteps?.map((k) => <li key={k}><strong>{k}</strong></li>)}</ol>
      <ul className="chips" aria-label="When to use it">{lesson.when.map((w) => <li key={w.title}>{w.title}</li>)}</ul>
      <div className="row foot"><small>* Starting point, test it</small><a className="btn small ghost" href={`#/learn/${id}`}>Full lesson</a></div>
    </article>
  )
}
