import { site } from '../../../content'
import type { Language, Project } from '../../../content'

export const ProductLink = ({ project, language, className }: { project: Project; language: Language; className: string }) => {
  const { demo, download } = project.links
  const href = demo ?? download
  return href && <a className={className} href={href} target="_blank" rel="noopener">{site.common[demo ? 'openSite' : 'download'][language]}</a>
}
