import { spoorthiProjectCollection } from './projectsPage.js'
import { signatureProject, selectedProjects } from '../tejes/projectArchive.js'
import { isHomepageProject } from '../shared/homepageProjects.js'
import { brandNames, withCanonicalBrand } from '../shared/brandNames.js'

// Legacy static studies have no publication status; saved Draft records must
// override them before filtering, rather than allowing a static fallback through.
export function getWorkspaceProjects(savedProjects = []) {
  const catalog = [
    ...spoorthiProjectCollection.map(project => ({ ...project, brand: 'Spoorthy Infra', status: 'Published' })),
    ...[signatureProject, ...selectedProjects].map(project => ({ ...project, brand: 'Tejas Interiors', status: 'Published', category: project.category || 'Interior design', coverImage: project.image.src, isConcept: true })),
  ]
  const saved = (Array.isArray(savedProjects) ? savedProjects : []).map(withCanonicalBrand).filter(project => brandNames.includes(project?.brand))
  const savedById = new Map(saved.map(project => [project.id, project]))
  const staticIds = new Set(catalog.map(project => project.id))
  return [
    ...catalog.map(project => ({ ...project, ...savedById.get(project.id) })),
    ...saved.filter(project => !staticIds.has(project.id)),
  ].map(project => ({ ...project, showOnHomepage: isHomepageProject(project) }))
}

export function getPublicProjects(savedProjects = []) {
  return getWorkspaceProjects(savedProjects).filter(project => !project.deleted && (project.status == null || project.status === 'Published'))
}

export function getPublicSpoorthiProjects(savedProjects = []) {
  return getPublicProjects(savedProjects).filter(project => project.brand === 'Spoorthy Infra')
}
