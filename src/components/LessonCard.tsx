import type { Chapter } from '../content/types'
import { lessonById } from '../content/lessons'
import { Art } from './Art'
import { Icon } from './ui'

/** Picture card: the effect on top, the name below, and the badge stamped on when earned. */
export function LessonCard({ chapter: c, section, to, earned, mode }: { chapter: Chapter; section: string; to: 'learn' | 'shots'; earned: boolean; mode?: string }) {
  const ready = !!lessonById(c.id)
  return (
    <li className={`lcard${ready ? '' : ' pending'}${earned ? ' earned' : ''}`}>
      <a href={`#/${ready ? to : 'learn'}/${c.id}`}>
        <div className="pic">
          <Art id={c.id} section={section} />
          {mode && <b className="cardmode">{mode}</b>}
          {earned && <span className="stamp mini" role="img" aria-label="Badge earned"><Icon name="check" /></span>}
        </div>
        <span className="name">{c.short ?? c.title}</span>
        <span className="state">{earned ? 'Done' : ready ? (to === 'shots' ? 'Open' : 'Start') : 'Soon'}</span>
      </a>
    </li>
  )
}
