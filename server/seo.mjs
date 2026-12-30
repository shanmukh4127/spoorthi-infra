import { routeMetadata } from '../src/data/routeMetadata.js'
import { spoorthyHomeHero, tejasHomeHero, tejasMobileHero } from '../src/data/shared/homepageHero.js'

const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
const projectPath = project => `/${project.brand === 'Tejas Interiors' ? 'tejes' : 'spoorthi'}/projects/${encodeURIComponent(project.id)}`

function preloadHero({ srcSet, sizes, media }) {
  const mediaAttribute = media ? ` media="${escape(media)}"` : ''
  return `<link rel="preload" as="image" imagesrcset="${escape(srcSet)}" imagesizes="${escape(sizes)}" fetchpriority="high"${mediaAttribute} />`
}

function homepagePreloads(pagePath) {
  if (pagePath === '/spoorthi') return preloadHero(spoorthyHomeHero)
  if (pagePath === '/tejes') return preloadHero(tejasMobileHero) + preloadHero({ ...tejasHomeHero, media: 'not all and (max-width: 600px)' })
  return ''
}

const homepageEntries = {
  '/spoorthi': 'src/pages/spoorthi/SpoorthiHomePage.jsx',
  '/tejes': 'src/pages/tejes/TejesHomePage.jsx',
}

function collectBundleAssets(manifest, entry, visited = new Set()) {
  const scripts = new Set()
  const styles = new Set()

  function visit(key) {
    const chunk = manifest[key]
    if (!chunk || visited.has(key)) return
    visited.add(key)
    for (const dependency of chunk.imports ?? []) visit(dependency)
    scripts.add(chunk.file)
    for (const style of chunk.css ?? []) styles.add(style)
  }

  visit(entry)
  return { scripts, styles }
}

export function homepageBundleLinks(manifest) {
  const shellChunks = new Set()
  const shell = collectBundleAssets(manifest, 'index.html', shellChunks)
  return Object.fromEntries(Object.entries(homepageEntries).map(([pathname, entry]) => {
    const { scripts, styles } = collectBundleAssets(manifest, entry, new Set(shellChunks))
    const links = [...styles].filter(style => !shell.styles.has(style))
      .map(style => `<link rel="stylesheet" href="/${escape(style)}" crossorigin />`)
    for (const script of scripts) {
      links.push(`<link rel="modulepreload" href="/${escape(script)}" crossorigin />`)
    }
    return [pathname, links.join('')]
  }))
}

export function sitemapXml(origin, projects) {
  const pages = Object.keys(routeMetadata).filter(path => routeMetadata[path].pageType !== 'admin' && !routeMetadata[path].canonicalPath)
  const paths = [...pages, ...projects.map(projectPath)]
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...new Set(paths)].map(path => `<url><loc>${escape(origin + path)}</loc></url>`).join('')}</urlset>`
}

export function robotsText(origin) {
  // Crawlers must be able to read the noindex tag on sign-in pages.
  return `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
}

export function findPageMetadata(pathname, projects) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = Object.hasOwn(routeMetadata, path) ? routeMetadata[path] : undefined
  if (page) return { ...page, path }
  const project = projects.find(item => decodeURIComponent(projectPath(item)) === path)
  if (project) return {
    path: projectPath(project),
    title: `${project.title} | ${project.brand}`,
    description: project.summary || project.description || `Explore ${project.title}, a ${project.isConcept ? 'design concept' : 'project'} from ${project.brand}.`,
  }
}

export function renderPageMetadata(html, pathname, origin, projects, metadata = findPageMetadata(pathname, projects), bundleLinks = '') {
  const title = metadata?.title || 'Page not found'
  const description = metadata?.description || 'Explore Spoorthy Infra and Tejas Interiors.'
  const robots = !metadata || metadata.pageType === 'admin' ? 'noindex,follow' : 'index,follow'
  const canonical = metadata ? escape(origin + (metadata.canonicalPath || metadata.path)) : ''
  const urlTags = canonical ? `<link rel="canonical" href="${canonical}" /><meta property="og:url" content="${canonical}" />` : ''
  const extra = `${urlTags}<meta name="robots" content="${robots}" />`
  return html.replace(/<title>.*?<\/title>/s, () => `<title>${escape(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/, (_, before, after) => `${before}${escape(description)}${after}`)
    .replace(/(<meta property="og:title" content=")[^"]*("\s*\/?>)/, (_, before, after) => `${before}${escape(title)}${after}`)
    .replace(/(<meta property="og:description" content=")[^"]*("\s*\/?>)/, (_, before, after) => `${before}${escape(description)}${after}`)
    .replace('</title>', `</title>${homepagePreloads(metadata?.path)}`)
    .replace('</head>', `${bundleLinks}${extra}\n</head>`)
}
