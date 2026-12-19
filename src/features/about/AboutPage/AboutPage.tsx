import { Link } from 'react-router'
import { site } from '../../../content'
import type { SiteControls } from '../../../shared/types/site'
import { PageShell } from '../../../shared/ui/PageShell'
import { Stages } from '../../../shared/ui/Stages'
import { TitledGrid } from '../../../shared/ui/TitledGrid'

export const AboutPage = (siteControls: SiteControls) => {
  const { language } = siteControls
  const { title, intro, change, standards, tool } = site.about

  return (
    <PageShell {...siteControls} title={`${site.common.about[language]}, ${site.brand.name[language]}`}>
      <section className="top"><h1>{title[language]}</h1><p>{intro[language]}</p></section>
      <section className="wrap two cost"><h2 className="big">{change.title[language]}</h2><ul>{change.items.map((item) => <li key={item.title.en}><h3>{item.title[language]}</h3><p>{item.copy[language]}</p></li>)}</ul></section>
      <Stages language={language} />
      <TitledGrid title={standards.title} items={standards.items} language={language} />
      <section className="deal"><div><h2>{tool.title[language]}</h2><p>{tool.copy[language]}</p></div><div><h2>{tool.see[language]}</h2><p><Link to="/projects/kestrel-harness">{tool.link[language]}</Link></p></div></section>
    </PageShell>
  )
}
