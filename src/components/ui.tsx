import type { ReactNode } from 'react'
import type { Status } from '../content/types'

const PATHS = {
  learn: 'M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z',
  shots: 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
  balance: 'M12 22v-5M12 17l-2-2M10 15c5 0 9-1 9-5M5 4h11v7H5zM21 8h-4',
  me: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  back: 'M15 5l-7 7 7 7',
  check: 'M5 12l5 5 9-10',
  play: 'M8 5l11 7-11 7z',
  pause: 'M8 5v14M16 5v14',
  next: 'M9 5l7 7-7 7',
} as const
export type IconName = keyof typeof PATHS

export const Icon = ({ name }: { name: IconName }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={PATHS[name]} />
  </svg>
)

/** `plain`: a small label, for pages with their own large heading further down. */
export const TopBar = ({ title, back, plain, children }: { title: string; back?: string; plain?: boolean; children?: ReactNode }) => (
  <header className="top">
    {back && <a className="iconbtn" href={back} aria-label="Back"><Icon name="back" /></a>}
    {plain ? <p className="where">{title}</p> : <h1>{title}</h1>}
    {children}
  </header>
)

/** Confirmed facts need no label. Everything else says so. */
export const StatusTag = ({ status }: { status: Status }) =>
  status === 'confirmed' ? null
    : <span className={`tag ${status}`}>{status === 'starting' ? 'Starting point' : 'Unverified'}</span>

/** Small uppercase line above a heading. */
export const Eyebrow = ({ children }: { children: ReactNode }) => <p className="eyebrow">{children}</p>

export const Notice = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="notice"><strong>{title}</strong><p>{children}</p></div>
)
