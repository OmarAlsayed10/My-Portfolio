import { site } from '../../../../content'
import type { Language } from '../../../../content'

const reelTags = (): Record<string, string> => {
  try { return JSON.parse(sessionStorage.getItem('reel-tags') ?? '{}') } catch { return {} }
}

export const ContactForm = ({ language }: { language: Language }) => {
  const { name, email, company, message, send } = site.contact

  return (
    <form className="mail-form" action={`https://formsubmit.co/${site.brand.email}`} method="POST">
      <input type="hidden" name="_subject" value="New Omar Alsayed portfolio inquiry" />
      <input type="hidden" name="_template" value="table" />
      {Object.entries(reelTags()).map(([tag, value]) => <input key={tag} type="hidden" name={tag} value={value} />)}
      <input className="honey" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>{name[language]}<input name="name" required autoComplete="name" /></label>
      <label>{email[language]}<input name="email" type="email" required autoComplete="email" /></label>
      <label>{company[language]}<input name="company" autoComplete="organization" /></label>
      <label>{message[language]}<textarea name="message" required rows={6} /></label>
      <button className="btn">{send[language]}</button>
    </form>
  )
}
