import { useRef } from 'react'
import { site } from '../../../../content'
import type { Language } from '../../../../content'
import { clamp, isCalm, smooth, useScrollScene } from '../../../../shared/motion/motion'

const rowHeight = 64
const headerHeight = 60
const edgeGap = 14

const rowsBetween = (top: number, bottom: number) => Array.from({ length: Math.max(0, Math.floor((bottom - top) / rowHeight)) }, (_, row) => top + row * rowHeight)

const freeSpots = (width: number, height: number, waiting: HTMLElement, heading: HTMLElement) => {
  if (width <= 800) {
    const rows = [...rowsBetween(headerHeight, waiting.offsetTop), ...rowsBetween(heading.offsetTop + heading.offsetHeight + edgeGap, height)]
    return rows.map((top, row) => ({ top, fromRight: row % 2 === 1 }))
  }
  if (height <= 640) return rowsBetween(headerHeight, height).flatMap((top) => [{ top, fromRight: false }, { top, fromRight: true }])
  return null
}
const pushDistance = 230

const prepareOpening = (section: HTMLElement) => {
  const calm = isCalm()
  const desk = section.querySelector<HTMLElement>('.desk')!
  const first = section.querySelector<HTMLElement>('.first')!
  const reply = section.querySelector<HTMLElement>('.reply')!
  const waitingLine = section.querySelector<HTMLElement>('.waiting')!
  const heading = section.querySelector<HTMLElement>('h1')!
  const count = section.querySelector<HTMLElement>('.waiting i')!
  const pointer = { x: -999, y: -999 }
  const started = performance.now()
  const notes = [...section.querySelectorAll<HTMLElement>('.msg')].map((node, index) => ({ node, index, pushX: 0, pushY: 0, ...site.home.inbox[index] }))
  section.onpointermove = (event) => { if (event.pointerType === 'mouse') { pointer.x = event.clientX; pointer.y = event.clientY } }

  return (progress: number, now: number) => {
    const width = desk.clientWidth
    const height = desk.clientHeight
    const spots = freeSpots(width, height, waitingLine, heading)
    const visible = Math.min(notes.length, spots?.length ?? notes.length)
    let waiting = 0
    notes.forEach((note) => {
      const { node, index } = note
      if (index >= visible) { node.style.visibility = 'hidden'; return }
      const born = calm ? 1 : clamp((now - started - 700 - index * 330) / 420)
      const pop = 1 - (1 - born) ** 3
      const turn = .07 + index / visible * .5
      const done = progress > turn
      const leave = smooth((progress - turn - .06) / .13)
      node.classList.toggle('done', done)
      if (born > 0 && !done) waiting++
      const spot = spots?.[index]
      const farLeft = width - node.offsetWidth - edgeGap
      const left = spot ? (spot.fromRight ? farLeft : edgeGap) : Math.min(note.x * width, farLeft)
      const top = spot ? spot.top : Math.min(note.y * height, height - node.offsetHeight - edgeGap)
      const awayX = left + node.offsetWidth / 2 - pointer.x
      const awayY = top + node.offsetHeight / 2 - pointer.y
      const distance = Math.hypot(awayX, awayY) || 1
      const force = calm ? 0 : Math.max(0, 1 - distance / pushDistance) * 46
      note.pushX += (awayX / distance * force - note.pushX) * .12
      note.pushY += (awayY / distance * force - note.pushY) * .12
      node.style.transform = `translate(${left + note.pushX + (calm ? 0 : leave * (width - left + 60))}px,${top + note.pushY + (1 - pop) * 36}px) scale(${.7 + .3 * pop})`
      node.style.opacity = String(calm ? 1 - leave : pop)
      node.style.visibility = born > 0 && leave < 1 ? 'visible' : 'hidden'
    })
    if (count.textContent !== String(waiting)) count.textContent = String(waiting)
    const out = smooth((progress - .66) / .1)
    const enter = smooth((progress - .76) / .12)
    first.style.opacity = String(1 - out)
    first.style.transform = calm ? 'none' : `translateY(${-out * height * .12}px)`
    reply.style.opacity = String(enter)
    reply.style.transform = calm ? 'none' : `translateY(${(1 - enter) * height * .12}px)`
    reply.inert = enter < .5
  }
}

export const Opening = ({ language }: { language: Language }) => {
  const section = useRef<HTMLElement>(null)
  useScrollScene(section, prepareOpening)
  const { waiting, question, answer, intro, start, inbox } = site.home

  return (
    <section className="open" ref={section}><div className="desk">
      <div className="first"><p className="waiting"><i />{waiting[language]}</p><h1>{question[language]}</h1></div>
      <div className="reply"><h2>{answer[language]}</h2><p>{intro[language]}</p><a className="btn" href="#contact">{start[language]}</a></div>
      <div dir="ltr" aria-hidden="true">{inbox.map((note, index) => (
        <div className="msg" dir={language === 'ar' ? 'rtl' : 'ltr'} key={index}>
          <small className="before-reply">{note.from[language]}</small><small className="after-reply">{site.common.answered[language]}</small>
          <span className="before-reply" dir="auto">{note.question[language]}</span><span className="after-reply" dir="auto">{note.answer[language]}</span>
        </div>
      ))}</div>
    </div></section>
  )
}
