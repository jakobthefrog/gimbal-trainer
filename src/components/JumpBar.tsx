import { useEffect, useRef, useState } from 'react'

/** Sticky shortcuts to the parts of a page. Each part needs the DOM id "section-<id>". `items` must be a constant. */
export function JumpBar({ items }: { items: { id: string; label: string }[] }) {
  const [here, setHere] = useState(items[0].id)
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    const on = () => {
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const at = atEnd ? items.at(-1) : items.findLast((x) => (document.getElementById(`section-${x.id}`)?.getBoundingClientRect().top ?? 1e9) < 140)
      setHere((at ?? items[0]).id)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [items])
  useEffect(() => {
    const b = bar.current?.querySelector<HTMLElement>('[aria-current]')
    if (b && bar.current) bar.current.scrollLeft = b.offsetLeft - 60
  }, [here])
  return (
    <nav className="jump" aria-label="Sections" ref={bar}>
      {items.map((s) => (
        <button key={s.id} aria-current={here === s.id || undefined}
          onClick={() => document.getElementById(`section-${s.id}`)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>{s.label}</button>
      ))}
    </nav>
  )
}
