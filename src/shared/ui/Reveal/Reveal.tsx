import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

export const Reveal = ({ as: Tag = 'div', className = '', children }: { as?: 'div' | 'li' | 'section'; className?: string; children: ReactNode }) => {
  const node = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!node.current) return
    const watcher = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { entry.target.classList.add('seen'); watcher.disconnect() } }, { rootMargin: '0px 0px -22% 0px' })
    watcher.observe(node.current)
    return () => watcher.disconnect()
  }, [])

  return <Tag ref={node as never} className={className}>{children}</Tag>
}
