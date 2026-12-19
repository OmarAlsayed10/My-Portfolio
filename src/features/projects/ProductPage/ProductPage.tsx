import { Link, Navigate, useParams } from 'react-router'
import { everything, site } from '../../../content'
import type { SiteControls } from '../../../shared/types/site'
import { Bubble } from '../../../shared/ui/Bubble'
import { ProductView } from '../../../shared/ui/Footage'
import { PageShell } from '../../../shared/ui/PageShell'
import { ProductLink } from '../../../shared/ui/ProductLink'
import { Reveal } from '../../../shared/ui/Reveal'

export const ProductPage = (siteControls: SiteControls) => {
  const { language } = siteControls
  const { slug } = useParams()
  const index = everything.findIndex((project) => project.slug === slug)
  if (index < 0) return <Navigate to="/projects" replace />
  const project = everything[index]
  const following = everything[(index + 1) % everything.length]
  const { name, headline, show, results, story, beforeAfter, work, roles, trust, business, fit } = project
  const labels = site.product

  return (
    <PageShell key={slug} {...siteControls} title={`${name}, ${site.brand.name[language]}`}>
      <section className="top"><h1>{name}</h1><p>{headline[language]}</p><p className="acts"><ProductLink project={project} language={language} className="btn" /></p></section>
      {show && <section className="screen"><ProductView show={show} /></section>}
      {results && <section className="facts">{results.map(({ value, label }) => <p key={label.en}><b dir="ltr">{value}</b>{label[language]}</p>)}</section>}
      {show && <Reveal as="section" className="talkback"><Bubble from={show.from[language]} text={show.question[language]} enter /><Bubble from={name} text={show.answer[language]} answer enter /></Reveal>}
      <section className="wrap tale">{story[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
      <section className="wrap change"><h2 className="big">{labels.changed[language]}</h2><ul>{beforeAfter.map(({ before, after }) => <Reveal as="li" key={before.en}><s><span>{before[language]}</span></s><span>{after[language]}</span></Reveal>)}</ul></section>
      <section className="wrap two"><h2 className="big">{labels.decided[language]}</h2><ul>{work.map(({ title, copy }) => <li key={title.en}><h3>{title[language]}</h3><p>{copy[language]}</p></li>)}</ul></section>
      <section className="wrap two cost"><h2 className="big">{labels.who[language]}</h2><ul>{roles.map(({ who, gets }) => <li key={who.en}><h3>{who[language]}</h3><p>{gets[language]}</p></li>)}</ul></section>
      <section className="wrap two"><h2 className="big">{labels.believe[language]}</h2><ul>{trust.map((reason) => <li key={reason.en}><p>{reason[language]}</p></li>)}</ul></section>
      <section className="deal"><div><h2>{labels.business[language]}</h2><p>{business[language]}</p></div><div><h2>{labels.fit[language]}</h2><p>{fit[language]}</p></div></section>
      <Link className="next" to={`/projects/${following.slug}`}>{labels.next[language]}<span>{following.name}</span></Link>
    </PageShell>
  )
}
