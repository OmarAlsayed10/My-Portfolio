import type { Language, Text, TitledCopy } from '../../../content'

export const TitledGrid = ({ title, items, language }: { title: Text; items: TitledCopy[]; language: Language }) => (
  <section className="wrap why"><h2 className="big">{title[language]}</h2><ul>{items.map((item) => <li key={item.title.en}><h3>{item.title[language]}</h3><p>{item.copy[language]}</p></li>)}</ul></section>
)
