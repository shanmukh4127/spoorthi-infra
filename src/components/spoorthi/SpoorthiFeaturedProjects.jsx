import LocalizedText from '../common/LocalizedText.jsx'
import HomepageProjectIndex from '../common/HomepageProjectIndex.jsx'
import ProjectScrollStory from '../common/ProjectScrollStory.jsx'
import { spoorthiShowcaseStages } from '../../data/spoorthi/demoShowcase.js'
import { createHomepageStory, getHomepageProjects } from '../../data/shared/homepageProjects.js'
import { routePaths } from '../../data/routePaths.js'
import '../../styles/spoorthi-featured-projects.css'

const scrollStoryRevision = import.meta.hot ? (import.meta.hot.data.projectRevision ?? 0) + 1 : 0
if (import.meta.hot) import.meta.hot.data.projectRevision = scrollStoryRevision

export default function SpoorthiFeaturedProjects({ projects, status }) {
  // Only use the published server response. A static demo cannot bypass a saved Draft.
  const visible = getHomepageProjects(projects, 'Spoorthi Infra').map(record => {
    const story = createHomepageStory(record)
    return { ...story.project, detailRoute: routePaths.spoorthi.projectDetail(record.id), homepageStages: record.isShowcaseDemo ? spoorthiShowcaseStages : story.stages, homepageCopy: story.copy }
  })
  return <section className="tfp tfp-home-projects spoorthi-featured-projects" id="spoorthi-demo-projects" aria-labelledby="spoorthi-demo-title">
    <header className="tfp-home-projects__intro">
      <h2 id="spoorthi-demo-title"><LocalizedText>{"Projects"}</LocalizedText></h2>
      {status !== 'ready' && <p className="sfp-status" role="status">{status === 'loading' ? 'Loading the project journeys…' : 'The project journeys are temporarily unavailable.'}</p>}
    </header>
    <HomepageProjectIndex projects={visible} />
    <p className="tfp-home-projects__note"><LocalizedText>{"Selected projects and design studies, from planning to visualization. Concept images are illustrative and do not represent completed client work."}</LocalizedText></p>
    <div className="sfp-project-stories">{visible.map((project, index) => <ProjectScrollStory key={`${project.id}-${scrollStoryRevision}`} project={project} index={index} total={visible.length} stages={project.homepageStages} copy={project.homepageCopy} projectLinkLabel={project.isConcept ? 'Explore demo study' : 'Explore project'} />)}</div>
  </section>
}
