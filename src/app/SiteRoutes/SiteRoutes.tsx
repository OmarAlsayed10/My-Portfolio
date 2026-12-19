import { useLayoutEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import { AboutPage } from '../../features/about/AboutPage'
import { ContactPage } from '../../features/contact/ContactPage'
import { HomePage } from '../../features/home/HomePage'
import { ProductPage } from '../../features/projects/ProductPage'
import { ProductsPage } from '../../features/projects/ProductsPage'
import { ServicesPage } from '../../features/services/ServicesPage'
import type { SiteControls } from '../../shared/types/site'

const ScrollReset = () => {
  const { pathname } = useLocation()
  useLayoutEffect(() => { scrollTo(0, 0) }, [pathname])
  return null
}

export const SiteRoutes = (siteControls: SiteControls) => (
  <><ScrollReset /><Routes>
    <Route path="/" element={<HomePage {...siteControls} />} />
    <Route path="/services" element={<ServicesPage {...siteControls} />} />
    <Route path="/projects" element={<ProductsPage {...siteControls} />} />
    <Route path="/projects/:slug" element={<ProductPage {...siteControls} />} />
    <Route path="/about" element={<AboutPage {...siteControls} />} />
    <Route path="/contact" element={<ContactPage {...siteControls} />} />
    <Route path="/skills" element={<Navigate to="/services" replace />} />
    <Route path="/capabilities" element={<Navigate to="/services" replace />} />
    <Route path="/method" element={<Navigate to="/about" replace />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></>
)
