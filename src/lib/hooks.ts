import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

const TABS_WITH_MEMORY = ['learn', 'shots']
const scrolls = new Map<string, number>()

/** The current page. Going back to Learn or Shots returns to where you were in the list. */
export function useRoute(): string[] {
  const read = () => location.hash.replace(/^#\/?/, '')
  const [path, setPath] = useState(read)
  useEffect(() => {
    history.scrollRestoration = 'manual'
    const on = () => setPath(read())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const key = path || 'learn'
  useLayoutEffect(() => {
    scrollTo(0, TABS_WITH_MEMORY.includes(key) ? scrolls.get(key) ?? 0 : 0)
    const save = () => { if ((read() || 'learn') === key) scrolls.set(key, scrollY) }
    addEventListener('scroll', save, { passive: true })
    return () => removeEventListener('scroll', save)
  }, [key])
  return key.split('/').filter(Boolean).map(decodeURIComponent)
}

/** Loads from storage, with a reload function to call after a change. */
export function useStored<T>(load: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T>()
  const [error, setError] = useState<string>()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const reload = useCallback(async () => {
    try { setData(await load()); setError(undefined) } catch (e) { setError(e instanceof Error ? e.message : String(e)) }
  }, deps)
  useEffect(() => { void reload() }, [reload])
  return { data, error, reload }
}

export function useBlobUrl(blob?: Blob) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    if (!blob) { setUrl(undefined); return }
    const u = URL.createObjectURL(blob)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [blob])
  return url
}

/** Shrinks a camera photo so profiles and backups stay small, but scale markings stay readable. */
export async function shrinkPhoto(file: File, max = 1800): Promise<Blob> {
  const bmp = await createImageBitmap(file)
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  bmp.close()
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('Could not read that photo.'))), 'image/jpeg', 0.88))
}
