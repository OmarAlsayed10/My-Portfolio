import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { parts, products, site } from '../../../content'
import type { SiteControls } from '../../../shared/types/site'
import { isCalm } from '../../../shared/motion/motion'
import { PageShell } from '../../../shared/ui/PageShell'

const clipOf = (index: number) => { const { app, media } = products[index].show; return app ? `phone-${media}` : media }

export const ProductsPage = (siteControls: SiteControls) => {
  const { language } = siteControls
  const { title, intro, parts: partsTitle } = site.products
  const list = useRef<HTMLUListElement>(null)
  const look = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const follow = () => setCurrent(Math.max(0, [...list.current?.children ?? []].findLastIndex((row) => row.getBoundingClientRect().top < innerHeight * .5)))
    addEventListener('scroll', follow, { passive: true })
    return () => removeEventListener('scroll', follow)
  }, [])

  useEffect(() => {
    look.current?.querySelectorAll('video').forEach((video, index) => { if (index === current && !isCalm()) video.play().catch(() => undefined); else video.pause() })
  }, [current])

  return (
    <PageShell {...siteControls} title={`${site.common.products[language]}, ${site.brand.name[language]}`}>
      <section className="top"><h1>{title[language]}</h1><p>{intro[language]}</p></section>
      <section className="catalog">
        <ul ref={list}>{products.map(({ slug, name, show }, index) => (
          <li key={slug} className={index === current ? 'now' : undefined} onMouseEnter={() => setCurrent(index)}>
            <Link to={`/projects/${slug}`}><h2>{name}</h2><p>{show.line[language]}</p><img src={`/media/${show.media}${show.app ? '-0' : ''}.jpg`} alt="" loading="lazy" /></Link>
          </li>
        ))}</ul>
        <div className="look" ref={look} aria-hidden="true">{products.map(({ slug, show }, index) => <video key={slug} className={[show.app && 'tall', index === current && 'now'].filter(Boolean).join(' ')} src={`/media/${clipOf(index)}.mp4`} poster={`/media/${clipOf(index)}.jpg`} muted loop playsInline preload="none" />)}</div>
      </section>
      <section className="wrap parts"><h2 className="big">{partsTitle[language]}</h2><ul>{parts.map(({ slug, name, description }) => <li key={slug}><h3><Link to={`/projects/${slug}`}>{name}</Link></h3><p>{description[language]}</p></li>)}</ul></section>
    </PageShell>
  )
}
