import { useMemo, useState, type ReactNode } from 'react'
import { Art, isDetail } from '../components/Art'
import { AxisDemo, BalanceDemo } from '../components/GimbalDemo'
import { InceptionDemo, ModeDemo } from '../components/ModeDemo'
import { JumpBar } from '../components/JumpBar'
import { ShotAnimation } from '../components/ShotAnimation'
import { SettingsCard } from '../components/SettingsCard'
import { ShotMedia } from '../components/ShotMedia'
import { Eyebrow, Icon, Notice, StatusTag, TopBar } from '../components/ui'
import { lessonById } from '../content/lessons'
import type { Demo } from '../content/types'
import { chapterById } from '../content/sections'
import { earnBadge, listBadges, removeBadge } from '../lib/db'
import { useStored } from '../lib/hooks'

const JUMPS = [
  { id: 'result', label: 'Result' }, { id: 'setup', label: 'Gimbal' }, { id: 'settings', label: 'R5' },
  { id: 'steps', label: 'Steps' }, { id: 'mistakes', label: 'Mistakes' }, { id: 'practice', label: 'Practice' },
]

function LessonDemo({ demo, id }: { demo: Demo; id: string }) {
  switch (demo) {
    case 'shot': return <ShotAnimation id={id} />
    case 'axes': return <AxisDemo />
    case 'locks': return <AxisDemo withLock />
    case 'balance-tilt': return <BalanceDemo views={['lensup', 'side']} />
    case 'balance-roll': return <BalanceDemo views={['back']} />
    case 'balance-pan': return <BalanceDemo views={['topAcross']} />
    case 'mode-PF': return <ModeDemo modes={['PF']} />
    case 'mode-PTF': return <ModeDemo modes={['PTF']} start="tilt" />
    case 'mode-POV': return <ModeDemo modes={['POV']} start="roll" />
    case 'mode-S': return <ModeDemo modes={['S']} />
    case 'mode-custom': return <ModeDemo modes={[]} />
    case 'mode-all': return <ModeDemo modes={['PF', 'PTF', 'POV', 'L']} />
    case 'inception': return <InceptionDemo />
  }
}

const Part = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section className="lsection" id={`section-${id}`}><header><h2>{title}</h2></header>{children}</section>
)

export function LessonScreen({ id }: { id: string }) {
  const lesson = lessonById(id)
  const chapter = chapterById(id)
  const { data: badges = [], reload } = useStored(listBadges)
  const [passed, setPassed] = useState<number[]>([])
  const device = lesson?.device ?? 'R5'
  const jumps = useMemo(() => JUMPS.map((j) => (j.id === 'settings' ? { ...j, label: device } : j)), [device])
  if (!chapter) return <TopBar title="Lesson not found" back="#/learn" />
  const section = chapter.section.id
  if (!lesson) return <><TopBar title={chapter.title} back="#/learn" /><div className="artframe"><Art id={id} section={section} /></div><p className="lead">This lesson is not written yet.</p></>
  const badge = badges.find((b) => b.lessonId === id)
  const left = lesson.practice.pass.length - passed.length

  return (
    <article className="lesson">
      <TopBar title={section === 'A' || section === 'B' ? chapter.section.nav : chapter.section.title} plain back="#/learn">{badge && <span className="stamp tiny" role="img" aria-label="Badge earned"><Icon name="check" /></span>}</TopBar>
      <JumpBar items={jumps} />

      <section className="lsection first" id="section-result">
        <ShotMedia lesson={lesson} section={section} title={<><Eyebrow>{`Lesson ${chapter.section.chapters.findIndex((c) => c.id === id) + 1} of ${chapter.section.chapters.length}`}</Eyebrow><h1>{chapter.title}</h1></>} />
        <h3>When to use it</h3>
        <ul className="cards">
          {lesson.when.map((w) => <li className="infocard" key={w.title}><div className="pic"><Art id={w.pic} section={section} /></div><strong>{w.title}</strong></li>)}
        </ul>
      </section>

      <Part id="setup" title="Gimbal setup">
        <div className="modecard">
          <b>{lesson.mode.short}</b>
          <div><strong>{lesson.mode.name}</strong><p>{lesson.mode.why.text}</p><StatusTag status={lesson.mode.why.status} />{lesson.mode.why.source && <small>{lesson.mode.why.source}</small>}</div>
        </div>
        <ul className="tiles">
          {lesson.setup.map((f) => <li className="tile" key={f.title}><strong className="do">{f.title}</strong><p>{f.text}</p><StatusTag status={f.status} />{f.source && <small>{f.source}</small>}</li>)}
        </ul>
      </Part>

      <Part id="settings" title={`${device} settings`}><SettingsCard settings={lesson.settings} /></Part>

      <Part id="steps" title="How to do it">
        {lesson.demo && <LessonDemo demo={lesson.demo} id={id} />}
        <ol className="stepcards">
          {lesson.steps.map((s, i) => (
            <li key={s.title} className={isDetail(s.pic) ? 'big' : undefined}><div className={`pic art-${section}`}><Art id={s.pic} section={section} stand /></div><div><strong><b>{i + 1}</b>{s.title}</strong><p>{s.text}</p>{s.source && <small>{s.source}</small>}</div></li>
          ))}
        </ol>
        {lesson.photoNeeded && <Notice title="Photo needed">{lesson.photoNeeded}</Notice>}
      </Part>

      <Part id="mistakes" title="Common mistakes">
        <ul className="tiles">
          {lesson.mistakes.map((m) => <li className="tile fix" key={m.sign}><div className="pic"><Art id={m.pic} section={section} /></div><strong>{m.sign}</strong><p>{m.fix}</p>{m.source && <small>{m.source}</small>}</li>)}
        </ul>
      </Part>

      <Part id="practice" title="Practice">
        <div className={`practicecard${badge ? ' won' : ''}`}>
          <p className="lead">{lesson.practice.task}</p>
          {!badge && (
            <fieldset>
              <legend>You pass when</legend>
              {lesson.practice.pass.map((c, i) => (
                <label className="checkrow" key={c}>
                  <input type="checkbox" checked={passed.includes(i)} onChange={() => setPassed(passed.includes(i) ? passed.filter((x) => x !== i) : [...passed, i])} />
                  <span>{c}</span>
                </label>
              ))}
            </fieldset>
          )}
          <div className={`badge${badge ? '' : ' locked'}`}>
            <span className="stamp">{badge && <Icon name="check" />}</span>
            <div><strong>{lesson.badge}</strong><p>{badge ? `Earned ${new Date(badge.earnedAt).toLocaleDateString()}` : 'Your badge for this lesson'}</p></div>
          </div>
          {badge
            ? <button className="btn wide ghost" onClick={async () => { if (confirm('Remove this badge and practise again?')) { await removeBadge(id); setPassed([]); await reload() } }}>Practise again</button>
            : <button className="btn wide" disabled={left > 0} onClick={async () => { await earnBadge(id); await reload() }}>{left > 0 ? `Tick ${left} more to finish` : 'Mark complete'}</button>}
        </div>
        {lesson.link && <a className="btn wide ghost" href={lesson.link.href}>{lesson.link.label}</a>}
        {chapter.shot && <a className="btn wide ghost" href={`#/shots/${id}`}>Open the field card</a>}
      </Part>
    </article>
  )
}
