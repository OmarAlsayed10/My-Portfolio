import { SiteRoutes } from './SiteRoutes'
import { useSitePreferences } from './hooks/useSitePreferences'

export const App = () => <SiteRoutes {...useSitePreferences()} />
