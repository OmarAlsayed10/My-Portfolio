import { useLayoutEffect, useState } from 'react'
import type { Language } from '../../content'
import type { SiteControls } from '../../shared/types/site'

export const useSitePreferences = (): SiteControls => {
  const [language, setLanguage] = useState<Language>(() => localStorage.getItem('omar-language') === 'ar' ? 'ar' : 'en')

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem('omar-language', language)
  }, [language])

  return { language, toggleLanguage: () => setLanguage((current) => current === 'en' ? 'ar' : 'en') }
}
