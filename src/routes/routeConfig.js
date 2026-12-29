import { lazy } from 'react'
import { routeMetadata } from '../data/routeMetadata.js'
import { routePaths } from '../data/routePaths.js'

const CivilConstructionPage = lazy(() => import('../pages/spoorthi/CivilConstructionPage.jsx'))
const SpoorthiContactPage = lazy(() => import('../pages/spoorthi/ContactPage.jsx'))
export const SpoorthiAdminPage = lazy(() => import('../pages/spoorthi/AdminPage.jsx'))
const SpoorthiDesign3DPage = lazy(() => import('../pages/spoorthi/Design3DPage.jsx'))
const SpoorthiHomePage = lazy(() => import('../pages/spoorthi/SpoorthiHomePage.jsx'))
const SpoorthiProjectsPage = lazy(() => import('../pages/spoorthi/ProjectsPage.jsx'))
const SpoorthiProjectDetailPage = lazy(() => import('../pages/spoorthi/ProjectDetailPage.jsx'))
const SpoorthiVrPage = lazy(() => import('../pages/spoorthi/VrPage.jsx'))
const TejesContactPage = lazy(() => import('../pages/tejes/ContactPage.jsx'))
const TejesDesign3DPage = lazy(() => import('../pages/tejes/Design3DPage.jsx'))
const TejesHomePage = lazy(() => import('../pages/tejes/TejesHomePage.jsx'))
const TejesInteriorDesignPage = lazy(() => import('../pages/tejes/InteriorDesignPage.jsx'))
const TejesProjectsPage = lazy(() => import('../pages/tejes/ProjectsPage.jsx'))
const TejesProjectDetailPage = lazy(() => import('../pages/tejes/ProjectDetailPage.jsx'))
const TejesVrPage = lazy(() => import('../pages/tejes/VrPage.jsx'))
const FurnitureCollectionPage = lazy(() => import('../pages/shared/FurnitureCollectionPage.jsx'))

function withMetadata(path, component) {
  return { path, component, metadata: routeMetadata[path] }
}

export const brandRouteConfig = Object.freeze({
  spoorthi: Object.freeze({
    home: withMetadata(routePaths.spoorthi.home, SpoorthiHomePage),
    sections: Object.freeze([
      withMetadata(routePaths.spoorthi.civilConstruction, CivilConstructionPage),
      withMetadata(routePaths.spoorthi.projects, SpoorthiProjectsPage),
      withMetadata(routePaths.spoorthi.projectDetail(), SpoorthiProjectDetailPage),
      withMetadata(routePaths.spoorthi.design3d, SpoorthiDesign3DPage),
      withMetadata(routePaths.spoorthi.vr, SpoorthiVrPage),
      withMetadata(routePaths.spoorthi.furniture, FurnitureCollectionPage),
      withMetadata(routePaths.spoorthi.contact, SpoorthiContactPage),
      withMetadata(routePaths.spoorthi.admin, SpoorthiAdminPage),
    ]),
  }),
  tejes: Object.freeze({
    home: withMetadata(routePaths.tejes.home, TejesHomePage),
    sections: Object.freeze([
      withMetadata(routePaths.tejes.interiorDesign, TejesInteriorDesignPage),
      withMetadata(routePaths.tejes.projects, TejesProjectsPage),
      withMetadata(routePaths.tejes.projectDetail(), TejesProjectDetailPage),
      withMetadata(routePaths.tejes.design3d, TejesDesign3DPage),
      withMetadata(routePaths.tejes.vr, TejesVrPage),
      withMetadata(routePaths.tejes.furniture, FurnitureCollectionPage),
      withMetadata(routePaths.tejes.contact, TejesContactPage),
    ]),
  }),
})
