import { useEffect } from 'react'
import type { RefObject } from 'react'

export const isCalm = () => matchMedia('(prefers-reduced-motion:reduce)').matches
export const clamp = (value: number) => Math.min(1, Math.max(0, value))
export const smooth = (value: number) => { const at = clamp(value); return at * at * (3 - 2 * at) }

const progressOf = (section: HTMLElement) => clamp(-section.getBoundingClientRect().top / (section.offsetHeight - innerHeight))

export const scrollToProgress = (section: HTMLElement | null, progress: number) => {
  if (section) scrollTo({ top: section.getBoundingClientRect().top + scrollY + progress * (section.offsetHeight - innerHeight), behavior: isCalm() ? 'auto' : 'smooth' })
}

type Draw = (progress: number, now: number) => void

export const useScrollScene = (sectionRef: RefObject<HTMLElement | null>, prepare: (section: HTMLElement) => Draw) => useEffect(() => {
  const section = sectionRef.current
  if (!section) return
  const draw = prepare(section)
  const calm = isCalm()
  let eased = progressOf(section)
  let last = 0
  let request = 0
  const step = (now: number) => {
    eased += (progressOf(section) - eased) * (calm ? 1 : 1 - Math.exp(-Math.min(50, now - last) / 120))
    last = now
    const { top, bottom } = section.getBoundingClientRect()
    if (top < innerHeight && bottom > 0) draw(eased, now)
    request = requestAnimationFrame(step)
  }
  request = requestAnimationFrame(step)
  return () => cancelAnimationFrame(request)
}, [sectionRef, prepare])
