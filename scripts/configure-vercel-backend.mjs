import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// Run before committing/deploying: Vercel reads routing configuration before the build.
export function createVercelConfig(backendOrigin = '') {
  const config = { $schema: 'https://openapi.vercel.sh/vercel.json', framework: 'vite', buildCommand: 'npm run build', outputDirectory: 'dist' }
  if (backendOrigin) {
    const url = new URL(backendOrigin)
    if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
      throw new Error('Use the backend HTTPS origin only, without credentials, a path, query, or fragment.')
    }
    // Route HTML and its Vite bundles to the same release, even when the two
    // hosts deploy at different times. Nested portfolio media stays on Vercel.
    const paths = ['', 'index\\.html', '(sitemap\\.xml|robots\\.txt|healthz)', '(api|uploads)/.*', '(spoorthi|tejes|admin)(/.*)?', 'assets/[^/]+\\.(js|css)']
    return { ...config, routes: [
      ...paths.map(pattern => ({ src: `^/(${pattern})$`, dest: `${url.origin}/$1` })),
      { handle: 'filesystem' },
    ] }
  }
  return { ...config, rewrites: ['spoorthi', 'tejes', 'admin'].map(brand => ({ source: `/${brand}/:path*`, destination: '/index.html' })) }
}

export async function writeVercelConfig(destination, backendOrigin) {
  await writeFile(destination, JSON.stringify(createVercelConfig(backendOrigin), null, 2) + '\n')
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const origin = process.argv[2] || process.env.SPOORTHI_BACKEND_ORIGIN
  if (!origin) throw new Error('Supply the real backend HTTPS origin as an argument or SPOORTHI_BACKEND_ORIGIN. No backend has been configured.')
  const destination = fileURLToPath(new URL('../vercel.json', import.meta.url))
  await writeVercelConfig(destination, origin)
  console.log('Prepared Vercel routes for the application, API, uploads and search endpoints.')
}
