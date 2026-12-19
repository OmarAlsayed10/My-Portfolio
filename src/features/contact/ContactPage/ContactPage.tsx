import { site } from '../../../content'
import type { SiteControls } from '../../../shared/types/site'
import { PageShell } from '../../../shared/ui/PageShell'
import { ContactForm } from './ContactForm'

export const ContactPage = (siteControls: SiteControls) => {
  const { language } = siteControls
  return (
    <PageShell {...siteControls} title={`${site.common.message[language]}, ${site.brand.name[language]}`}>
      <section className="top"><h1>{site.contact.title[language]}</h1><p><a href={`mailto:${site.brand.email}`}>{site.brand.email}</a></p></section>
      <ContactForm language={language} />
    </PageShell>
  )
}
