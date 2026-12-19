import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { site } from '../../../../content'
import type { SiteControls } from '../../../types/site'

export const SiteHeader = ({ language, toggleLanguage }: SiteControls) => {
  const bar = useRef<HTMLElement>(null)

  useEffect(() => {
    let last = scrollY
    const follow = () => {
      const node = bar.current
      if (!node) return
      const opening = document.querySelector<HTMLElement>('.open')
      const past = scrollY > (opening ? opening.offsetHeight - innerHeight : 20)
      node.classList.toggle('away', past && scrollY > last && !node.contains(document.activeElement))
      node.classList.toggle('solid', past)
      last = scrollY
    }
    follow()
    addEventListener('scroll', follow, { passive: true })
    return () => removeEventListener('scroll', follow)
  }, [])

  return (
    <header className="bar" ref={bar}>
      <b><Link to="/">{site.brand.name[language]}</Link></b>
      <NavLink to="/services">{site.common.services[language]}</NavLink>
      <NavLink to="/projects">{site.common.products[language]}</NavLink>
      <NavLink to="/about">{site.common.about[language]}</NavLink>
      <a href="#contact">{site.common.message[language]}</a>
      <button type="button" lang={language === 'en' ? 'ar' : 'en'} onClick={toggleLanguage}>{site.common.language[language]}</button>
    </header>
  )
}
