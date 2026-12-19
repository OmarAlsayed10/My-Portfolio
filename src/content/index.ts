import projectsJson from './projects.json'
import siteJson from './site.json'

export type Language = 'en' | 'ar'
export type Text = { en: string; ar: string }
export type Message = { from: Text; question: Text; answer: Text }
export type TitledCopy = { title: Text; copy: Text }

export type Showcase = Message & {
  media: string
  fact: Text
  line: Text
  detail: Text
  embed?: boolean
  app?: boolean
}

export type Project = {
  slug: string
  name: string
  description: Text
  headline: Text
  story: { en: string[]; ar: string[] }
  beforeAfter: { before: Text; after: Text }[]
  work: TitledCopy[]
  roles: { who: Text; gets: Text }[]
  fit: Text
  business: Text
  trust: Text[]
  results?: { value: string; label: Text }[]
  links: { github: string | null; demo: string | null; download: string | null }
  show?: Showcase
}

export type Product = Project & { show: Showcase }

export const site = siteJson
const projects = projectsJson as Project[]
export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug)
export const nameOf = (slug: string) => projectBySlug(slug)?.name ?? slug
export const products = site.productOrder.map(projectBySlug) as Product[]
export const parts = site.partOrder.map(projectBySlug) as Project[]
export const everything: Project[] = [...products, ...parts]
