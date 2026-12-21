import { routeMetadata } from '../src/data/routeMetadata.js'

const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
const projectPath = project => `/${project.brand === 'Tejes Interiors' ? 'tejes' : 'spoorthi'}/projects/${encodeURIComponent(project.id)}`

export function sitemapXml(origin, projects) {
  const pages = Object.keys(routeMetadata).filter(path => !path.includes('admin'))
  const paths = [...pages, ...projects.map(projectPath)]
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...new Set(paths)].map(path => `<url><loc>${escape(origin + path)}</loc></url>`).join('')}</urlset>`
}

export function robotsText(origin) {
  return `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /spoorthi/admin\nSitemap: ${origin}/sitemap.xml\n`
}

export function renderPageMetadata(html, pathname, origin, projects) {
  const project = projects.find(item => decodeURIComponent(projectPath(item)) === pathname)
  const metadata = routeMetadata[pathname] || (project && { title: `${project.title} | ${project.brand}`, description: project.description || `Explore ${project.title}, a ${project.isConcept ? 'design concept' : 'project'} from ${project.brand}.` })
  const title = metadata?.title || 'Page not found'
  const description = metadata?.description || 'Explore Spoorthi Infra and Tejes Interiors.'
  const noindex = !metadata || pathname.includes('admin')
  const extra = `<link rel="canonical" href="${escape(origin + pathname)}" /><meta property="og:url" content="${escape(origin + pathname)}" /><meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow'}" />`
  return html.replace(/<title>.*?<\/title>/s, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/, (_, before, after) => `${before}${escape(description)}${after}`)
    .replace(/(<meta property="og:title" content=")[^"]*("\s*\/?>)/, (_, before, after) => `${before}${escape(title)}${after}`)
    .replace(/(<meta property="og:description" content=")[^"]*("\s*\/?>)/, (_, before, after) => `${before}${escape(description)}${after}`)
    .replace('</head>', `${extra}\n</head>`)
}
