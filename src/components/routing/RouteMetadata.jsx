import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getRouteMetadata } from '../../data/routeMetadata.js'

function RouteMetadata({ children }) {
  const { pathname } = useLocation()
  const publicOrigin = useRef(null)

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const metadata = getRouteMetadata(path)
    const suppliedCanonical = document.head.querySelector('link[rel="canonical"]')
    publicOrigin.current ??= suppliedCanonical ? new URL(suppliedCanonical.href).origin : window.location.origin
    const update = (title, description, noindex, canonicalPath) => {
      document.title = title
      const meta = (selector, attribute, key, value) => {
        let element = document.head.querySelector(selector)
        if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, key); document.head.append(element) }
        element.setAttribute('content', value)
      }
      meta('meta[name="description"]', 'name', 'description', description)
      meta('meta[property="og:title"]', 'property', 'og:title', title)
      meta('meta[property="og:description"]', 'property', 'og:description', description)
      meta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex,follow' : 'index,follow')
      let canonical = document.head.querySelector('link[rel="canonical"]')
      if (!canonicalPath) {
        canonical?.remove()
        document.head.querySelector('meta[property="og:url"]')?.remove()
        return
      }
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical) }
      canonical.href = publicOrigin.current + canonicalPath
      meta('meta[property="og:url"]', 'property', 'og:url', canonical.href)
    }
    const description = metadata.description || 'Explore Spoorthy Infra and Tejas Interiors.'
    if (metadata.pageType !== 'project-detail') {
      const notFound = metadata.pageType === '404'
      update(metadata.title, description, notFound || metadata.pageType === 'admin', notFound ? null : (metadata.canonicalPath || path))
      return undefined
    }
    if (suppliedCanonical && new URL(suppliedCanonical.href).pathname === path
      && document.head.querySelector('meta[name="robots"]')?.content === 'index,follow') return undefined
    update(metadata.title, description, true)
    const controller = new AbortController()
    fetch('/api/public/projects', { signal: controller.signal }).then(response => response.ok ? response.json() : null).then(data => {
      const brand = metadata.brand === 'tejes' ? 'Tejas Interiors' : 'Spoorthy Infra'
      const project = data?.projects?.find(item => item.brand === brand && decodeURIComponent(path.split('/').at(-1)) === item.id)
      if (project && !controller.signal.aborted) {
        update(`${project.title} | ${project.brand}`, project.summary || project.description || description, false, `/${metadata.brand}/projects/${encodeURIComponent(project.id)}`)
      }
    }).catch(() => {})
    return () => controller.abort()
  }, [pathname])

  return children
}

export default RouteMetadata
