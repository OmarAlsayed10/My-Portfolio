import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { site } from '../../../content'
import type { Text } from '../../../content'
import type { SiteControls } from '../../types/site'
import { ContactEnd } from './ContactEnd'
import { SiteHeader } from './SiteHeader'

type PageShellProps = SiteControls & { title: string; end?: Text; children: ReactNode }

export const PageShell = ({ title, end = site.common.end, children, ...siteControls }: PageShellProps) => {
  useEffect(() => { document.title = title }, [title])

  return <><SiteHeader {...siteControls} /><main>{children}<ContactEnd language={siteControls.language} title={end} /></main></>
}
