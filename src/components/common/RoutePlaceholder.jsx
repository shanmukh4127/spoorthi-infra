import LocalizedText from './LocalizedText.jsx'
import { SectionWrapper, PageContainer } from '../layout/index.js'

function RoutePlaceholder({ title, description = 'Page structure is established. Content will be added in the next phase.' }) {
  return <SectionWrapper variant="hero"><PageContainer><div className="layout-flow"><p className="type-label"><LocalizedText>{"Page overview"}</LocalizedText></p><h1 className="type-h1"><LocalizedText>{title}</LocalizedText></h1><p className="type-body-large"><LocalizedText>{description}</LocalizedText></p></div></PageContainer></SectionWrapper>
}

export default RoutePlaceholder
