import { useLocation, useRoutes } from 'react-router-dom'
import { Suspense } from 'react'
import RouteMetadata from './components/routing/RouteMetadata.jsx'
import RouteFocusManager from './components/routing/RouteFocusManager.jsx'
import PageTransition from './components/routing/PageTransition.jsx'
import { appRoutes } from './routes/appRoutes.jsx'
import { LanguageProvider } from './components/common/LanguageProvider.jsx'
import PageErrorBoundary from './components/routing/PageErrorBoundary.jsx'
import ExperienceMetrics from './components/common/ExperienceMetrics.jsx'

function App() {
  const routes = useRoutes(appRoutes)
  const { pathname } = useLocation()

  return (
    <LanguageProvider>
      <ExperienceMetrics />
      <Suspense fallback={<p className="route-loading" role="status">Loading page…</p>}>
        <RouteMetadata>
          <RouteFocusManager />
          <PageErrorBoundary key={pathname}>
            <PageTransition>{routes}</PageTransition>
          </PageErrorBoundary>
        </RouteMetadata>
      </Suspense>
    </LanguageProvider>
  )
}

export default App
