import { useEffect } from 'react'
import { Outlet, useLocation, useSearchParams } from 'react-router-dom'
import { useSite } from '../../services/site.js'
import SiteHeader from './SiteHeader.jsx'
import SiteFooter from './SiteFooter.jsx'
import FloatingContact from './FloatingContact.jsx'
import { scrollToHash } from './scrollToHash.js'

// Frame for every public page: header on top, page below
export default function SiteLayout() {
  const site = useSite()
  const { pathname } = useLocation()
  const cls = useSearchParams()[0].get('class')

  // Browser tab: website name and favicon from Brand & Credit
  useEffect(() => {
    if (!site) return
    // Meta title and description from the SEO settings (falls back to the website name)
    const page = pathname === '/' ? 'home' : pathname.split('/')[1]
    // Each Courses class can have its own title and description (courses-prekg ...)
    const seo = (page === 'courses' && site.seo?.[`courses-${cls}`]?.title && site.seo[`courses-${cls}`]) || site.seo?.[page]
    document.title = seo?.title || site.brand.site_name
    if (seo?.description) {
      let meta = document.querySelector('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = seo.description
    }
    if (site.brand.favicon) {
      let link = document.querySelector('link[rel="icon"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'icon'
        document.head.appendChild(link)
      }
      link.href = site.brand.favicon
    }
  }, [site, pathname, cls])

  // Links to a section on this same page (like /#enquiry): scroll there and keep correcting while the page settles
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return
      const u = new URL(a.href, window.location.href)
      if (u.origin !== window.location.origin || !u.hash || u.pathname !== window.location.pathname) return
      e.preventDefault()
      window.history.pushState(null, '', u.pathname + u.search + u.hash)
      scrollToHash(u.hash.slice(1))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Opening a page with #section in the address: go to that section
  useEffect(() => {
    if (window.location.hash) scrollToHash(window.location.hash.slice(1))
  }, [pathname])

  // New page: start at the top
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      {site ? <SiteHeader brand={site.brand} header={site.header} /> : <div style={{ height: 132 }} />}
      <Outlet />
      {site && <SiteFooter brand={site.brand} header={site.header} footer={site.footer} legals={site.legal} />}
      {site && <FloatingContact phone={site.header.phone} email={site.header.email} settings={site.floating} />}
    </>
  )
}
