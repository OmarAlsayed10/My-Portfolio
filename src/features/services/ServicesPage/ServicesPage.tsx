import { Link } from 'react-router'
import { nameOf, projectBySlug, site } from '../../../content'
import type { SiteControls } from '../../../shared/types/site'
import { Bubble } from '../../../shared/ui/Bubble'
import { ProductView } from '../../../shared/ui/Footage'
import { PageShell } from '../../../shared/ui/PageShell'
import { Reveal } from '../../../shared/ui/Reveal'

export const ServicesPage = (siteControls: SiteControls) => {
  const { language } = siteControls
  const { title, intro, items, included, unsure } = site.services

  return (
    <PageShell {...siteControls} title={`${site.common.services[language]}, ${site.brand.name[language]}`}>
      <section className="top"><h1>{title[language]}</h1><p>{intro[language]}</p></section>
      {items.map(({ slug, name, copy, gets, from, question, answer }) => (
        <section className="serve" key={slug}>
          <div><h2>{name[language]}</h2><p className="say">{copy[language]}</p><ul>{gets.map((item) => <li key={item.en}>{item[language]}</li>)}</ul><Link to={`/projects/${slug}`}>{site.common.seeIn[language]} {nameOf(slug)}</Link></div>
          <Reveal className="view">
            <div className="talk"><Bubble from={from[language]} text={question[language]} enter /><Bubble from={site.common.answered[language]} text={answer[language]} answer enter /></div>
            <ProductView show={projectBySlug(slug)!.show!} />
          </Reveal>
        </section>
      ))}
      <section className="deal">
        <div><h2>{included.title[language]}</h2><ul>{included.items.map((item) => <li key={item.en}>{item[language]}</li>)}</ul></div>
        <div><h2>{unsure.title[language]}</h2><p>{unsure.copy[language]}</p></div>
      </section>
    </PageShell>
  )
}
