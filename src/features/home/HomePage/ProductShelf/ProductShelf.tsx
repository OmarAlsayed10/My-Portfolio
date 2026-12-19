import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { products, site } from '../../../../content'
import type { Language, Product } from '../../../../content'
import { isCalm, scrollToProgress, smooth, useScrollScene } from '../../../../shared/motion/motion'
import { ProductLink } from '../../../../shared/ui/ProductLink'
import { ProductView } from '../../../../shared/ui/Footage'

const ShelfPanel = ({ product, language, current }: { product: Product; language: Language; current: boolean }) => {
  const [isLive, setIsLive] = useState(false)
  const { name, slug, show, links, beforeAfter } = product
  useEffect(() => { if (!current) setIsLive(false) }, [current])

  return (
    <article className="panel" inert={!current}>
      {show.app ? <ProductView show={show} /> : <div className="live">{isLive ? <iframe src={links.demo!} title={name} /> : <ProductView show={show} />}</div>}
      <div>
        <p className="who">{name}</p>
        <h3>{show.fact[language]}</h3>
        <p className="line">{show.line[language]}</p>
        <ul className="swap">{beforeAfter.slice(0, 2).map(({ before, after }) => <li key={before.en}><s>{before[language]}</s>{after[language]}</li>)}</ul>
        <p className="acts">
          {show.embed ? !isLive && <button type="button" onClick={() => setIsLive(true)}>{site.common.useHere[language]}</button> : <ProductLink project={product} language={language} className="go" />}
          <Link to={`/projects/${slug}`}>{site.common.read[language]}</Link>
        </p>
      </div>
    </article>
  )
}

export const ProductShelf = ({ language }: { language: Language }) => {
  const run = useRef<HTMLDivElement>(null)
  const names = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  useScrollScene(run, useCallback((section) => {
    const belt = section.querySelector<HTMLElement>('.belt')!
    const calm = isCalm()
    return (progress) => {
      const at = progress * (products.length - 1)
      const whole = Math.floor(at)
      const place = calm ? Math.round(at) : whole + smooth((at - whole - .3) / .4)
      const direction = document.documentElement.dir === 'rtl' ? 1 : -1
      belt.style.transform = `translateX(${direction * place * 100}%)`
      setCurrent(Math.round(place))
    }
  }, []))

  useEffect(() => {
    const list = names.current
    const name = list?.children[current] as HTMLElement | undefined
    if (list && name) list.scrollTo({ left: name.offsetLeft - list.offsetLeft - list.clientWidth / 2 + name.offsetWidth / 2, behavior: isCalm() ? 'auto' : 'smooth' })
  }, [current, language])

  return (
    <section className="shelf">
      <h2 className="big">{site.home.shelf[language]}</h2>
      <div className="run" ref={run}><div className="stage">
        <div className="names" ref={names}>{products.map(({ slug, name }, index) => <button type="button" key={slug} aria-current={index === current || undefined} onClick={() => scrollToProgress(run.current, index / (products.length - 1))}>{name}</button>)}</div>
        <div className="belt">{products.map((product, index) => <ShelfPanel key={product.slug} product={product} language={language} current={index === current} />)}</div>
      </div></div>
    </section>
  )
}
