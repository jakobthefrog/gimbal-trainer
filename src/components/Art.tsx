import { basicsArt } from './art/basics'
import { chapterArt } from './art/chapters'
import { pushInArt } from './art/push-in'

/** All pictures: chapters by chapter id, lesson details as "lesson-id/name". */
const art = { ...chapterArt, ...basicsArt, ...pushInArt }

export const hasArt = (id: string) => id in art

/** `stand` shows the whole picture resting on the bottom edge. The default fills its box and may crop. */
export function Art({ id, section, wide = false, stand = false }: { id: string; section: string; wide?: boolean; stand?: boolean }) {
  return (
    <svg className={`art art-${section}`} viewBox={wide ? '-40 0 200 100' : '0 0 120 100'} aria-hidden="true" preserveAspectRatio={stand ? 'xMidYMax meet' : 'xMidYMid slice'}>
      <rect x="-40" width="200" height="100" fill="var(--art-a)" />
      {art[id]}
    </svg>
  )
}
