import { useEffect } from 'react'
import { experienceRoute } from '../../data/shared/experience.js'

// Web Vitals describe the initial document navigation. Route groups exclude IDs and query strings.
export default function ExperienceMetrics() {
  useEffect(() => {
    const route = experienceRoute(window.location.pathname)
    if (!route) return
    const controller = new AbortController()
    fetch('/api/public/experience', { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(async config => {
        if (!config?.enabled || controller.signal.aborted) return
        const { onLCP, onINP, onCLS } = await import('web-vitals')
        if (controller.signal.aborted) return
        const report = ({ name, value }) => {
          const body = JSON.stringify({ route, name, value })
          const blob = new Blob([body], { type: 'application/json' })
          if (!navigator.sendBeacon?.('/api/public/experience', blob)) {
            void fetch('/api/public/experience', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {})
          }
        }
        onLCP(report)
        onINP(report)
        onCLS(report)
      }).catch(() => {})
    return () => controller.abort()
  }, [])
  return null
}
