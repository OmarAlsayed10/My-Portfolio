import { useRef } from 'react'
import type { MouseEvent } from 'react'
import { Link } from 'react-router'
import { nameOf, site } from '../../../../content'
import type { Language } from '../../../../content'
import { clamp, scrollToProgress, useScrollScene } from '../../../../shared/motion/motion'
import { Bubble } from '../../../../shared/ui/Bubble'

const services = site.home.services
const isShortScreen = () => matchMedia('(max-height:620px)').matches

const prepareServices = (section: HTMLElement) => {
  const rows = [...section.querySelectorAll('details')]
  rows[0].open = true
  return (progress: number) => {
    if (isShortScreen()) return
    const at = progress * rows.length
    const current = Math.min(rows.length - 1, Math.floor(at))
    rows.forEach((row, index) => { if (row.open !== (index === current)) row.open = index === current })
    rows[current].style.setProperty('--fill', String(clamp(at - current)))
  }
}

export const ServicePicker = ({ language }: { language: Language }) => {
  const section = useRef<HTMLElement>(null)
  useScrollScene(section, prepareServices)

  const scrollToService = (event: MouseEvent, index: number) => {
    if (isShortScreen()) return
    event.preventDefault()
    scrollToProgress(section.current, (index + .35) / services.length)
  }

  return (
    <section className="services" ref={section}><div>
      <h2>{site.home.servicesTitle[language]}</h2>
      <div>{services.map(({ slug, name, copy, from, question, answer }, index) => (
        <details key={slug}>
          <summary onClick={(event) => scrollToService(event, index)}>{name[language]}</summary>
          <div className="inside">
            <div><p>{copy[language]}</p><Link to={`/projects/${slug}`}>{site.common.seeIn[language]} {nameOf(slug)}</Link></div>
            <div className="talk"><Bubble from={from[language]} text={question[language]} /><Bubble from={site.common.answered[language]} text={answer[language]} answer /></div>
          </div>
        </details>
      ))}</div>
    </div></section>
  )
}
