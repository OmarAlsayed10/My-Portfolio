import { useEffect, useRef } from 'react'
import type { Showcase } from '../../../content'
import { isCalm } from '../../motion/motion'

export const Footage = ({ name }: { name: string }) => {
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const node = video.current
    if (!node || isCalm()) return
    const watcher = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) node.play().catch(() => undefined); else node.pause() }, { threshold: .25 })
    watcher.observe(node)
    return () => watcher.disconnect()
  }, [name])

  return <video ref={video} key={name} src={`/media/${name}.mp4`} poster={`/media/${name}.jpg`} muted loop playsInline preload="none" aria-hidden="true" />
}

export const Phones = ({ name }: { name: string }) => (
  <div className="phones" aria-hidden="true">{[0, 1, 2].map((index) => <div className="phone" key={index}><img src={`/media/${name}-${index}.jpg`} alt="" loading="lazy" /></div>)}</div>
)

export const ProductView = ({ show }: { show: Showcase }) => show.app ? <Phones name={show.media} /> : <Footage name={show.media} />
