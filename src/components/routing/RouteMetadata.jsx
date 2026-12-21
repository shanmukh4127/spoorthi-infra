import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getRouteMetadata } from '../../data/routeMetadata.js'

function RouteMetadata({ children }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const metadata = getRouteMetadata(pathname)
    const update = (title, description, noindex) => {
      document.title = title
      const meta = (selector, attribute, key, value) => {
        let element = document.head.querySelector(selector)
        if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, key); document.head.append(element) }
        element.setAttribute('content', value)
      }
      meta('meta[name="description"]', 'name', 'description', description)
      meta('meta[property="og:title"]', 'property', 'og:title', title)
      meta('meta[property="og:description"]', 'property', 'og:description', description)
      meta('meta[property="og:url"]', 'property', 'og:url', window.location.origin + pathname)
      meta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex,follow' : 'index,follow')
      let canonical = document.head.querySelector('link[rel="canonical"]')
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical) }
      canonical.href = window.location.origin + pathname
    }
    const description = metadata.description || 'Explore Spoorthi Infra and Tejes Interiors.'
    update(metadata.title, description, ['admin', '404', 'project-detail'].includes(metadata.pageType))
    if (metadata.pageType !== 'project-detail') return undefined
    const controller = new AbortController()
    fetch('/api/public/projects', { signal: controller.signal }).then(response => response.ok ? response.json() : null).then(data => {
      const project = data?.projects?.find(item => decodeURIComponent(pathname.split('/').at(-1)) === item.id)
      if (project) update(`${project.title} | ${project.brand}`, project.description || description, false)
    }).catch(() => {})
    return () => controller.abort()
  }, [pathname])

  return children
}

export default RouteMetadata
