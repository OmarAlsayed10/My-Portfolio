import { useEffect, useRef, useState } from 'react'
import { site } from '../../../../content'
import type { Language } from '../../../../content'
import { clamp, isCalm } from '../../../../shared/motion/motion'

const workingDays = 26
const hoursPerDay = 8

const useCounting = (goal: number) => {
  const [shown, setShown] = useState(goal)
  const current = useRef(goal)

  useEffect(() => {
    const from = current.current
    const begun = performance.now()
    let request = 0
    const roll = (now: number) => {
      const at = isCalm() ? 1 : clamp((now - begun) / 420)
      current.current = Math.round(from + (goal - from) * (1 - (1 - at) ** 3))
      setShown(current.current)
      if (at < 1) request = requestAnimationFrame(roll)
    }
    request = requestAnimationFrame(roll)
    return () => cancelAnimationFrame(request)
  }, [goal])

  return shown
}

export const CostCalculator = ({ language }: { language: Language }) => {
  const [messages, setMessages] = useState(40)
  const [minutes, setMinutes] = useState(3)
  const hours = Math.round(messages * minutes * workingDays / 60)
  const shownHours = useCounting(hours)
  const { title, many, long, note, result } = site.home.cost

  return (
    <section className="wrap cost">
      <h2 className="big">{title[language]}</h2>
      <div><p className="hours">{shownHours}</p><p>{result[language]} {Math.round(hours / hoursPerDay)}</p></div>
      <div>
        <label>{many[language]}<output>{messages}</output><input type="range" min="5" max="150" step="5" value={messages} onChange={(event) => setMessages(Number(event.target.value))} /></label>
        <label>{long[language]}<output>{minutes}</output><input type="range" min="1" max="10" value={minutes} onChange={(event) => setMinutes(Number(event.target.value))} /></label>
        <p>{note[language]}</p>
      </div>
    </section>
  )
}
