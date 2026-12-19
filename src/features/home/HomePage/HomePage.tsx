import { site } from '../../../content'
import type { SiteControls } from '../../../shared/types/site'
import { PageShell } from '../../../shared/ui/PageShell'
import { Stages } from '../../../shared/ui/Stages'
import { TitledGrid } from '../../../shared/ui/TitledGrid'
import { CostCalculator } from './CostCalculator'
import { Opening } from './Opening'
import { PhoneTour } from './PhoneTour'
import { ProductShelf } from './ProductShelf'
import { ServicePicker } from './ServicePicker'

export const HomePage = (siteControls: SiteControls) => {
  const { language } = siteControls
  const { title, end, why, pay, refuse, ask } = site.home

  return (
    <PageShell {...siteControls} title={title[language]} end={end}>
      <Opening language={language} />
      <CostCalculator language={language} />
      <ServicePicker language={language} />
      <PhoneTour language={language} />
      <ProductShelf language={language} />
      <Stages language={language} />
      <TitledGrid title={why.title} items={why.items} language={language} />
      <section className="deal">{[pay, refuse].map((side) => <div key={side.title.en}><h2>{side.title[language]}</h2><ul>{side.items.map((item) => <li key={item.en}>{item[language]}</li>)}</ul></div>)}</section>
      <section className="wrap ask"><h2 className="big">{ask.title[language]}</h2><div>{ask.items.map((item) => <details name="ask" key={item.title.en}><summary>{item.title[language]}</summary><p>{item.copy[language]}</p></details>)}</div></section>
    </PageShell>
  )
}
