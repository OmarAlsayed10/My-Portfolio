import { useEffect, useRef } from 'react'
import { site } from '../../../content'
import type { Language } from '../../../content'

export const Stages = ({ language }: { language: Language }) => {
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const light = () => {
      const stages = [...list.current?.children ?? []]
      const current = Math.max(0, stages.findLastIndex((stage) => stage.getBoundingClientRect().top < innerHeight * .5))
      stages.forEach((stage, index) => stage.classList.toggle('now', index === current))
    }
    light()
    addEventListener('scroll', light, { passive: true })
    return () => removeEventListener('scroll', light)
  }, [])

  return (
    <section className="wrap work">
      <header><h2 className="big">{site.home.work[language]}</h2><p>{site.home.workNote[language]}</p></header>
      <ol ref={list}>{site.stages.map(({ title, copy, output }) => <li key={title.en}><h3>{title[language]}</h3><p>{copy[language]}<span className="output">{output[language]}</span></p></li>)}</ol>
    </section>
  )
}
