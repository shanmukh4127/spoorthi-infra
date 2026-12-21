import LocalizedText from '../common/LocalizedText.jsx'
import { useState } from 'react'
import { PageContainer, SectionWrapper } from '../layout/index.js'
import EmptyState from '../states/EmptyState.jsx'
import SpoorthiProjectEntry from './SpoorthiProjectEntry.jsx'
import { ShortlistPanel } from '../common/ProjectShortlist.jsx'
import { routePaths } from '../../data/routePaths.js'

function SpoorthiProjectCollection({ projects = [], approvedIds = [], presentationById = {}, content }) {
  const [category, setCategory] = useState('All projects')
  const approved = new Set(approvedIds)
  const seen = new Set()
  const published = projects.filter((project) => {
    if (!project || project.deleted || project.status === 'Draft' || typeof project.id !== 'string' || !approved.has(project.id) || seen.has(project.id)) return false
    if (typeof project.title !== 'string' || !project.title.trim()) return false
    seen.add(project.id)
    return true
  })
  const categories = ['All projects', ...new Set(published.map((project) => project.category).filter(Boolean))]
  const visible = category === 'All projects' ? published : published.filter((project) => project.category === category)

  return (
    <SectionWrapper className="spoorthi-project-collection">
      <ShortlistPanel projects={published} detailPath={routePaths.spoorthi.projectDetail} />
      <PageContainer>
        <header className="spoorthi-project-collection__heading">
          <div>
            <p className="type-label"><LocalizedText>{content.label}</LocalizedText></p>
            <h2><LocalizedText>{content.title}</LocalizedText></h2>
          </div>
          <p><LocalizedText>{content.description}</LocalizedText></p>
        </header>
        {published.length > 0 && <div className="spoorthi-project-collection__toolbar">
          <div className="spoorthi-project-collection__filters" role="group" aria-label="Filter projects by category">
            {categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <p role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
        </div>}
        {visible.length ? <div className="spoorthi-project-collection__previews">
          {visible.map((project) => <SpoorthiProjectEntry key={project.id} number={published.indexOf(project) + 1} project={project} presentation={presentationById[project.id]} />)}
        </div> : <EmptyState className="spoorthi-project-collection__empty" title={content.emptyTitle} description={content.emptyDescription} />}
      </PageContainer>
    </SectionWrapper>
  )
}

export default SpoorthiProjectCollection
