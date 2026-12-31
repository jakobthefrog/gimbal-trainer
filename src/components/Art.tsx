import { basicsArt } from './art/basics'
import { chapterArt } from './art/chapters'
import { detailArt as setupArt } from './art/detail'
import { modeArt } from './art/modes'
import { D_H, D_W } from './art/mt3'
import { pushInArt } from './art/push-in'

/** All pictures: chapters by chapter id, lesson details as "lesson-id/name". */
const art = { ...chapterArt, ...basicsArt, ...pushInArt }

/** Setup pictures (d/...) and mode pictures (m/...). */
const detailArt = { ...setupArt, ...modeArt }

export const hasArt = (id: string) => id in art || id in detailArt
/** Detailed pictures need the full width of a card. */
export const isDetail = (id: string) => id in detailArt

/** `stand` shows the whole picture resting on the bottom edge. The default fills its box and may crop. */
export function Art({ id, section, wide = false, stand = false }: { id: string; section: string; wide?: boolean; stand?: boolean }) {
  if (isDetail(id)) return (
    <svg className={`art art-${section}`} viewBox={`0 0 ${D_W} ${D_H}`} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width={D_W} height={D_H} fill="var(--art-a)" />
      {detailArt[id]}
    </svg>
  )
  return (
    <svg className={`art art-${section}`} viewBox={wide ? '-40 0 200 100' : '0 0 120 100'} aria-hidden="true" preserveAspectRatio={stand ? 'xMidYMax meet' : 'xMidYMid slice'}>
      <rect x="-40" width="200" height="100" fill="var(--art-a)" />
      {art[id]}
    </svg>
  )
}
