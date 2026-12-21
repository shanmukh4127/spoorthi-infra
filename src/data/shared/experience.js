export const experienceMetrics = Object.freeze({ LCP: { step: 50, max: 60000 }, INP: { step: 50, max: 60000 }, CLS: { step: 0.01, max: 10 } })
export const experienceRoutes = ['gateway', 'spoorthi-home', 'spoorthi-projects', 'spoorthi-services', 'spoorthi-contact', 'tejes-home', 'tejes-projects', 'tejes-services', 'tejes-contact']

export function experienceRoute(pathname) {
  const parts = pathname.split('/').filter(Boolean)
  if (!parts.length) return 'gateway'
  const [brand, section] = parts
  if (!['spoorthi', 'tejes'].includes(brand) || section === 'admin') return null
  const page = !section ? 'home' : section === 'projects' ? 'projects' : section === 'contact' ? 'contact' : 'services'
  return `${brand}-${page}`
}
