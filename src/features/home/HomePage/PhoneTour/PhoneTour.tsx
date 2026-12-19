import { useRef } from 'react'
import { Link } from 'react-router'
import { products, site } from '../../../../content'
import type { Language } from '../../../../content'
import { clamp, isCalm, smooth, useScrollScene } from '../../../../shared/motion/motion'
import { Bubble } from '../../../../shared/ui/Bubble'

const tourProducts = ['avira-sports', 'centlark', 'OverQualified'].map((slug) => products.find((product) => product.slug === slug)!)
const clipStart: Record<string, number> = { avira: 1.5 }

const prepareTour = (section: HTMLElement) => {
  const calm = isCalm()
  const title = section.querySelector<HTMLElement>('.tour-title')!
  const handset = section.querySelector<HTMLElement>('.handset')!
  const screens = [...section.querySelectorAll('video')]
  const steps = [...section.querySelectorAll<HTMLElement>('.step')].map((node) => {
    const [asks, replies] = node.querySelectorAll<HTMLElement>('.msg')
    return { node, asks, replies, more: node.querySelector<HTMLElement>('.more-line')! }
  })
  const pop = (node: HTMLElement, enter: number, leave: number) => {
    node.style.opacity = String(clamp(enter * 1.6) * (1 - leave))
    node.style.transform = calm ? 'none' : `translateY(${(1 - enter) * 70 - leave * 90}px) scale(${.8 + .2 * enter})`
  }

  return (progress: number) => {
    const small = innerWidth <= 800
    const height = innerHeight
    const units = progress * (tourProducts.length + .7)
    const rise = smooth(units / .6)
    const at = Math.min(tourProducts.length - .001, Math.max(0, units - .5))
    const current = Math.floor(at)
    const within = at - current
    const slide = current === tourProducts.length - 1 ? 0 : smooth((within - .82) / .18)
    title.style.transform = `translateY(${-rise * height * .8}px)`
    handset.style.transform = `translate(-50%,calc(-50% + ${(1 - rise) * height * .58 + height * (small ? -.01 : .02)}px))`

    screens.forEach((screen, index) => {
      const away = index - current - slide
      const { media } = tourProducts[index].show
      screen.style.transform = `translateY(${away * 100}%)`
      screen.style.visibility = Math.abs(away) < 1 ? 'visible' : 'hidden'
      if (Math.abs(index - current) > 1) return
      if (!screen.src) screen.src = `/media/phone-${media}.mp4`
      const first = clipStart[media] ?? 0
      const played = index < current ? 1 : index > current ? 0 : within
      const wanted = first + clamp((played - .12) / .6) * (screen.duration - first - .05)
      if (screen.readyState > 1 && !screen.seeking && Math.abs(screen.currentTime - wanted) > .016) screen.currentTime = wanted
    })

    steps.forEach(({ node, asks, replies, more }, index) => {
      node.style.visibility = index === current && units > .3 ? 'visible' : 'hidden'
      if (index !== current) return
      const begun = index ? within : units - .35
      pop(asks, smooth(begun / .16), slide)
      pop(replies, smooth((begun - .24) / .16), slide)
      more.style.opacity = String(smooth((begun - .36) / .14) * (1 - slide))
    })
  }
}

export const PhoneTour = ({ language }: { language: Language }) => {
  const section = useRef<HTMLElement>(null)
  useScrollScene(section, prepareTour)

  return (
    <section className="track" ref={section}><div className="pin">
      <h2 className="tour-title">{site.home.tour[language]}</h2>
      <div className="handset" aria-hidden="true">{tourProducts.map(({ slug, show }) => <video key={slug} poster={`/media/phone-${show.media}.jpg`} muted playsInline preload="auto" />)}</div>
      {tourProducts.map(({ slug, name, show }) => (
        <div className="step" key={slug}>
          <div className="asks"><Bubble from={show.from[language]} text={show.question[language]} /></div>
          <div className="replies">
            <Bubble from={name} text={show.answer[language]} answer />
            <p className="more-line"><span className="more">{show.detail[language]} </span><Link to={`/projects/${slug}`}>{site.common.see[language]} {name}</Link></p>
          </div>
        </div>
      ))}
    </div></section>
  )
}
