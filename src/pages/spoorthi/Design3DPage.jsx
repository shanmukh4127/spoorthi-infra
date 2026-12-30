import LocalizedText from '../../components/common/LocalizedText.jsx'
import { sectionPhotos } from '../../data/shared/sectionPhotos.js'
import { PageContainer, SectionWrapper } from '../../components/layout/index.js'
import SectionHeading from '../../components/content/SectionHeading.jsx'
import TextLink from '../../components/common/TextLink.jsx'
import DesignDevelopmentStudy from '../../components/spoorthi/DesignDevelopmentStudy.jsx'
import DesignVisualization from '../../components/spoorthi/DesignVisualization.jsx'
import DesignWorkflow from '../../components/spoorthi/DesignWorkflow.jsx'
import DesignDrawing from '../../components/spoorthi/DesignDrawing.jsx'
import { spoorthiDesign3d } from '../../data/spoorthi/index.js'
import { routePaths } from '../../data/routePaths.js'
import '../../styles/spoorthi-design-3d.css'

function Design3DPage() {
  const { intro, development, visualization, workflow, intent, continuation } = spoorthiDesign3d
  return <div className="spoorthi-design-page">
    <SectionWrapper className="design-intro" backdrop={sectionPhotos.studio}><PageContainer>
      <div className="design-intro__layout">
        <SectionHeading as="h1" eyebrow={intro.eyebrow} title={intro.title} description={intro.description} />
        <div className="design-intro__sketch" aria-hidden="true"><DesignDrawing /><span className="type-label"><LocalizedText>{"Architecture / Planning / Visualization"}</LocalizedText></span></div>
        <p className="design-intro__aside type-label"><LocalizedText>{"Ideas"}</LocalizedText><br /><LocalizedText>{"shaped"}</LocalizedText><br /><LocalizedText>{"into"}</LocalizedText><br /><LocalizedText>{"spaces."}</LocalizedText></p>
      </div>
      <nav className="design-intro__actions" aria-label="Explore architectural design"><TextLink to={routePaths.spoorthi.contact} variant="arrow"><LocalizedText>{"Discuss your design"}</LocalizedText></TextLink><TextLink href="#design-development" variant="arrow"><LocalizedText>{"Explore the process"}</LocalizedText></TextLink></nav>
      <aside className="design-intro__notice" aria-label="About the illustrations"><p className="type-label"><LocalizedText>{intro.notice}</LocalizedText></p><p>{intro.note}</p></aside>
    </PageContainer></SectionWrapper>
    <SectionWrapper id="design-development" className="design-development"><PageContainer>
      <SectionHeading eyebrow={development.eyebrow} title={development.title} />
      <DesignDevelopmentStudy stages={development.stages} caption={development.caption} />
    </PageContainer></SectionWrapper>
    <SectionWrapper id="design-visualization" className="design-feature"><PageContainer>
      <div className="design-feature__layout">
        <div className="design-feature__copy"><SectionHeading eyebrow={visualization.eyebrow} title={visualization.title} /><p><LocalizedText>{visualization.description}</LocalizedText></p><p className="type-label"><LocalizedText>{"Proportion / Material / Light"}</LocalizedText></p><TextLink href="#design-workflow" variant="arrow"><LocalizedText>{"Explore the design layers"}</LocalizedText></TextLink></div>
        <DesignVisualization primary={visualization.primary} caption={visualization.caption} />
      </div>
    </PageContainer></SectionWrapper>
    <SectionWrapper id="design-workflow" className="design-process"><PageContainer>
      <div className="design-process__layout"><SectionHeading eyebrow={workflow.eyebrow} title={workflow.title} /><DesignWorkflow steps={workflow.steps} note={workflow.note} /></div>
    </PageContainer></SectionWrapper>
    <SectionWrapper id="design-intent" className="design-intent" backdrop={sectionPhotos.architecture}><PageContainer>
      <div className="design-intent__layout">
        <DesignVisualization primary={intent.media} caption="Facade & material detail / AI-generated concept" />
        <div className="design-intent__copy"><SectionHeading eyebrow={intent.eyebrow} title={intent.title} /><p><LocalizedText>{intent.description}</LocalizedText></p><p className="type-label"><LocalizedText>{intent.supporting}</LocalizedText></p></div>
        <div className="design-intent__sketch" aria-hidden="true"><DesignDrawing /></div>
      </div>
      <nav className="design-continuation__actions" aria-label="Continue exploring Spoorthy">{continuation.links.map(link => <TextLink key={link.path} variant="arrow" to={link.path}><LocalizedText>{link.label}</LocalizedText></TextLink>)}</nav>
    </PageContainer></SectionWrapper>
  </div>
}
export default Design3DPage
