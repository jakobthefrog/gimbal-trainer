import { basicsArt } from './art/basics'
import { coverArt } from './art/covers'
import { detailArt as setupArt } from './art/detail'
import { modeArt } from './art/modes'
import { D_H, D_W } from './art/mt3'
import { shotArt as firstShots } from './art/shots'
import { skillArt } from './art/skills'
import { Backdrop } from './art/shapes'

/** Small icons on a 120 x 100 canvas, as "lesson-id/name" or "b/name". */
const icons = basicsArt
/** Setup pictures (d/...) and mode pictures (m/...). */
/** First shots (s/...) and Building skills (k/...). */
const shotArt = { ...firstShots, ...skillArt }
const detailArt = { ...setupArt, ...modeArt }

export const hasArt = (id: string) => id in icons || isDetail(id) || id in coverArt
/** Detailed pictures need the full width of a card. */
export const isDetail = (id: string) => id in detailArt || id in shotArt

/** Covers use the chapter id. `stand` shows a whole icon resting on the bottom edge. The default fills its box and may crop. */
export function Art({ id, section, stand = false }: { id: string; section: string; stand?: boolean }) {
  if (id in coverArt) return <svg className={`art art-${section}`} viewBox="0 0 240 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">{coverArt[id]}</svg>
  // Shot pictures use the middle band of the cover canvas.
  if (id in shotArt) return <svg className={`art art-${section}`} viewBox="0 75 240 165" aria-hidden="true" preserveAspectRatio="xMidYMid slice">{shotArt[id]}</svg>
  if (isDetail(id)) return <svg className={`art art-${section}`} viewBox={`0 0 ${D_W} ${D_H}`} aria-hidden="true" preserveAspectRatio="xMidYMid slice"><Backdrop w={D_W} h={D_H} />{detailArt[id]}</svg>
  return <svg className={`art art-${section}`} viewBox="0 0 120 100" aria-hidden="true" preserveAspectRatio={stand ? 'xMidYMax meet' : 'xMidYMid slice'}>{/* Larger than the canvas, because a standing icon leaves room above it. */}<Backdrop x={-40} y={-80} w={200} h={220} />{icons[id]}</svg>
}
