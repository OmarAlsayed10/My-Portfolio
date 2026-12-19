import { useRef } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { site } from '../../../../content'
import type { Language, Text } from '../../../../content'

const SiteFooter = ({ language }: { language: Language }) => (
  <footer>
    <span>{site.brand.name[language]}</span>
    <Link to="/services">{site.common.services[language]}</Link>
    <Link to="/projects">{site.common.products[language]}</Link>
    <Link to="/about">{site.common.about[language]}</Link>
    <a href={`mailto:${site.brand.email}`}>{site.brand.email}</a>
    <a href={site.brand.linkedin}>LinkedIn</a>
    <a href={site.brand.github}>GitHub</a>
  </footer>
)

export const ContactEnd = ({ language, title }: { language: Language; title: Text }) => {
  const message = useRef<HTMLTextAreaElement>(null)

  const sendOnWhatsApp = (event: FormEvent) => {
    event.preventDefault()
    const text = message.current?.value.trim()
    if (!text) return message.current?.focus()
    open(`${site.brand.whatsapp}?text=${encodeURIComponent(site.common.greeting[language] + text)}`, '_blank', 'noopener')
  }

  return (
    <section className="end" id="contact">
      <h2 className="big">{title[language]}</h2>
      <form onSubmit={sendOnWhatsApp}>
        <label htmlFor="message">{site.common.field[language]}</label>
        <textarea id="message" ref={message} placeholder={site.common.placeholder[language]} />
        <button className="btn">{site.common.send[language]}</button>
        <Link to="/contact">{site.common.email[language]}</Link>
      </form>
      <SiteFooter language={language} />
    </section>
  )
}
