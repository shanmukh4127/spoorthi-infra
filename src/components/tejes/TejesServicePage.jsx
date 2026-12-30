import LocalizedText from '../common/LocalizedText.jsx'
import { PageContainer, SectionWrapper } from '../layout/index.js'
import Media from '../common/Media.jsx'
import TextLink from '../common/TextLink.jsx'
import { routePaths } from '../../data/routePaths.js'
import { tejesConceptMedia } from '../../data/tejes/studio.js'
import { sectionPhotos } from '../../data/shared/sectionPhotos.js'
import '../../styles/tejes-pages.css'

function TejesServicePage({ content }) {
  return <div className="tejes-detail-page">
    <SectionWrapper className="tejes-detail-intro"><PageContainer><div className="tejes-detail-split"><div><p className="type-label"><LocalizedText>{content.eyebrow}</LocalizedText></p><h1><LocalizedText>{content.title}</LocalizedText></h1><p className="tejes-detail-lead"><LocalizedText>{content.description}</LocalizedText></p><nav className="tejes-detail-actions" aria-label="Explore the service"><TextLink to={routePaths.tejes.contact} variant="arrow"><LocalizedText>{"Discuss your space"}</LocalizedText></TextLink><TextLink to={content.secondLink.path} variant="arrow"><LocalizedText>{content.secondLink.label}</LocalizedText></TextLink></nav></div><Media {...tejesConceptMedia} aspect="portrait" /></div></PageContainer></SectionWrapper>
    <SectionWrapper className="tejes-detail-services" backdrop={sectionPhotos.materials}><PageContainer><div className="tejes-detail-section-heading"><h2><LocalizedText>{content.heading}</LocalizedText></h2><p><LocalizedText>{content.supporting}</LocalizedText></p></div><div className="tejes-detail-grid">{content.items.map(([title, description]) => <article key={title}><h3><LocalizedText>{title}</LocalizedText></h3><p><LocalizedText>{description}</LocalizedText></p></article>)}</div></PageContainer></SectionWrapper>
    <SectionWrapper className="tejes-detail-closing" backdrop={sectionPhotos.interiors}><PageContainer><div><p className="type-label"><LocalizedText>{"Begin with your brief"}</LocalizedText></p><h2><LocalizedText>{"Your space. Your priorities."}</LocalizedText></h2><p><LocalizedText>{"Tell us about the interior you have in mind and what you would like it to do for you."}</LocalizedText></p><TextLink to={routePaths.tejes.contact} variant="arrow"><LocalizedText>{"Start a conversation"}</LocalizedText></TextLink></div></PageContainer></SectionWrapper>
  </div>
}
export default TejesServicePage
