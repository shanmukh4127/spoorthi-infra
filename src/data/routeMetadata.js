import { routePaths } from './routePaths.js'

const furnitureMetadata = {
  title: 'Furniture Collection | Spoorthy X Tejas',
  description: 'Explore sofas, recliners, sofa beds, cots, headboards, dining sets, dressing tables and puppy chairs from Spoorthy Infra and Tejas Interiors.',
  pageType: 'collection',
}

export const routeMetadata = Object.freeze({
  '/': { title: 'Spoorthy Infra × Tejas Interiors', description: 'Choose a practice.', pageType: 'gateway' },
  '/admin': { title: 'Spoorthy × Tejas Admin', description: 'Manage projects, services, enquiries and website settings.', pageType: 'admin' },
  '/spoorthi': { title: 'Spoorthy Infra | Architecture & Construction', description: 'Thoughtful architecture, clear planning, and purposeful construction. Explore Spoorthy Infra services, architectural concepts, and spatial experiences.', brand: 'spoorthi', route: '/spoorthi', navigationLabel: 'Home', pageType: 'home' },
  '/spoorthi/civil-construction': { title: 'Civil Construction', description: 'Explore Spoorthy Infra civil construction and engineering services.', brand: 'spoorthi', route: '/spoorthi/civil-construction', navigationLabel: 'Civil Construction', pageType: 'service' },
  '/spoorthi/projects': { title: 'Concept Collection | Spoorthy Infra', description: 'Explore architectural concept studies in residential design, construction planning, and spatial experiences.', brand: 'spoorthi', route: '/spoorthi/projects', navigationLabel: 'Projects', pageType: 'projects' },
  '/spoorthi/design-3d': { title: 'Spoorthy Design / 3D', description: 'Explore 2D planning and 3D visualization within the Spoorthy Infra design journey.', brand: 'spoorthi', route: '/spoorthi/design-3d', navigationLabel: 'Design / 3D', pageType: 'service' },
  '/spoorthi/vr': { title: 'Spoorthy VR Experience', description: 'Explore the spatial understanding layer of the Spoorthy Infra design journey.', brand: 'spoorthi', route: '/spoorthi/vr', navigationLabel: 'VR Experience', pageType: 'experience' },
  [routePaths.spoorthi.furniture]: { ...furnitureMetadata, brand: 'spoorthi', canonicalPath: routePaths.tejes.furniture },
  '/spoorthi/contact': { title: 'Contact Spoorthy Infra', description: 'Start a construction, infrastructure, or design conversation with Spoorthy Infra.', brand: 'spoorthi', route: '/spoorthi/contact', navigationLabel: 'Contact', pageType: 'contact' },
  '/spoorthi/admin': { title: 'Spoorthy Admin Dashboard', description: 'Manage Spoorthy Infra projects, services and enquiries.', brand: 'spoorthi', route: '/spoorthi/admin', navigationLabel: 'Admin', pageType: 'admin' },
  '/tejes': { title: 'Tejas Interiors', description: 'Interior spaces shaped with clarity, material, and light.', brand: 'tejes', route: '/tejes', navigationLabel: 'Home', pageType: 'home' },
  '/tejes/interior-design': { title: 'Interior Design', description: 'Explore Tejas Interiors spatial and interior design services.', brand: 'tejes', route: '/tejes/interior-design', navigationLabel: 'Interior Design', pageType: 'service' },
  '/tejes/projects': { title: 'Tejas Projects', description: 'Explore selected Tejas Interiors work when verified project material is available.', brand: 'tejes', route: '/tejes/projects', navigationLabel: 'Projects', pageType: 'projects' },
  '/tejes/design-3d': { title: 'Tejas Design / 3D', description: 'Explore spatial planning and 3D visualization within the Tejas Interiors design journey.', brand: 'tejes', route: '/tejes/design-3d', navigationLabel: 'Design / 3D', pageType: 'service' },
  '/tejes/vr': { title: 'Tejas VR Experience', description: 'Explore the immersive spatial understanding layer of the Tejas Interiors design journey.', brand: 'tejes', route: '/tejes/vr', navigationLabel: 'VR Experience', pageType: 'experience' },
  [routePaths.tejes.furniture]: { ...furnitureMetadata, brand: 'tejes' },
  '/tejes/contact': { title: 'Contact Tejas Interiors', description: 'Begin an interior or spatial design conversation with Tejas Interiors.', brand: 'tejes', route: '/tejes/contact', navigationLabel: 'Contact', pageType: 'contact' },
})

export function getRouteMetadata(pathname) {
  if (pathname.startsWith('/spoorthi/projects/')) return { title: 'Spoorthy Project', description: 'Explore a Spoorthy Infra project record and its connected design journey.', brand: 'spoorthi', route: pathname, pageType: 'project-detail' }
  if (pathname.startsWith('/tejes/projects/')) return { title: 'Tejas Project Study', description: 'An illustrative Tejas Interiors project study awaiting approved project records.', brand: 'tejes', route: pathname, pageType: 'project-detail' }
  return routeMetadata[pathname] ?? { title: 'Page not found', pageType: '404' }
}
