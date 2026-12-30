import LocalizedText from '../../components/common/LocalizedText.jsx'
import SectionBackdrop from '../../components/common/SectionBackdrop.jsx'
import { sectionPhotos } from '../../data/shared/sectionPhotos.js'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageContainer, SectionWrapper } from '../../components/layout/index.js'
import { routePaths } from '../../data/routePaths.js'
import { spoorthyHomeHero } from '../../data/shared/homepageHero.js'
import usePublicProjects from '../../data/usePublicProjects.js'
import { companyStory } from '../../data/spoorthi/companyStory.js'
import SpoorthiFeaturedProjects from '../../components/spoorthi/SpoorthiFeaturedProjects.jsx'
import ClientTestimonials from '../../components/common/ClientTestimonials.jsx'
import { useLanguage } from '../../components/common/languageContext.js'
import '../../styles/spoorthi-home-structure.css'
import '../../styles/spoorthi-home-hero.css'

const paths = routePaths.spoorthi
const services = [
  { number: '01', title: 'Civil construction', description: 'Connect the layout, structure and architectural details with the space you want to create.', path: paths.civilConstruction },
  { number: '02', title: 'Architecture & planning', description: 'Explore layouts, circulation, proportion and the relationships between spaces.', path: paths.design3d },
  { number: '03', title: '3D & spatial experiences', description: 'Review form, material and light through visualization and an interactive concept study.', path: paths.vr },
]
const faqs = [
  ['Where do I start?', 'Share the project type, location, approximate area and your priorities through our contact page. Your enquiry goes directly to the Spoorthy team.'],
  ['Can I explore a design before construction?', 'The design pages connect 2D planning with 3D visualization. The spatial experience also includes an interactive concept study you can explore in your browser.'],
  ['How is project cost determined?', 'Cost depends on location, area, scope, materials and finish level. Use the project planner to organize your requirements, then request a quotation based on your brief.'],
  ['Are these completed client projects?', 'The current illustrated collection contains architectural concept studies. They demonstrate design ideas and are not presented as completed client projects.'],
]

function Eyebrow({ children, number }) {
  const { t } = useLanguage()
  return <p className="sh-eyebrow">{number && <span>{number} /</span>}{t(children)}</p>
}
function HomeLink({ to, children }) {
  const { t } = useLanguage()
  return <Link to={to} className="sh-button">{t(children)}<ArrowUpRight size={18} aria-hidden="true" /></Link>
}
function SpoorthiHomePage() {
  const { t } = useLanguage()
  const { projects: allProjects, services: publishedServices, testimonials, status } = usePublicProjects()
  const visibleServices = status === 'ready' ? services.filter(service => publishedServices.some(saved => saved.name.toLowerCase() === service.title.toLowerCase())) : []
  const founder = companyStory.founder
  const founderReady = founder.approved && founder.name && founder.role && founder.biography
  const founderPortrait = founderReady && founder.portrait
  const milestones = companyStory.milestones.filter(item => item.approved && item.title)

  return <div className="spoorthi-home">
    <section className="sh-hero" aria-labelledby="sh-hero-title">
      <PageContainer fullWidth>
        <div className="sh-hero__grid">
          <div className="sh-hero__copy">
            <Eyebrow><LocalizedText>{"Spoorthy Infra / Architecture & construction"}</LocalizedText></Eyebrow>
            <h1 id="sh-hero-title">{t('A vision for space.')}<br /><em>{t('Built around you.')}</em></h1>
            <p>{t('Architecture, construction and spatial design, from the first plan to a new perspective.')}</p>
            <div className="sh-hero__actions"><a href="#spoorthi-demo-projects" className="sh-button">{t('Explore projects')} <ArrowRight size={17} aria-hidden="true" /></a><Link to={paths.contact} className="sh-text-link">{t('Discuss your project')}</Link></div>
          </div>
          <figure className="sh-hero__visual">
            <div className="sh-hero__image"><img {...spoorthyHomeHero} width="1536" height="1024" alt="Architectural illustration of a contemporary home with stone, timber and landscaped surroundings" fetchPriority="high" /></div>
            <figcaption><span><LocalizedText>{"From vision to built form"}</LocalizedText></span><small><LocalizedText>{"Architectural illustration · Not a completed client project"}</LocalizedText></small></figcaption>
          </figure>
        </div>
      </PageContainer>
    </section>
    <SpoorthiFeaturedProjects projects={allProjects} status={status} />
    <div className="sh-story">
      <section id="spoorthi-home-content" tabIndex="-1" className="sh-founder" data-story-section="leadership" aria-labelledby="leadership-title">
        <PageContainer>
          <div className="sh-story-opening"><span><LocalizedText>{"Spoorthy Infra / The company story"}</LocalizedText></span><a href="#our-approach"><LocalizedText>{"From vision to built form "}</LocalizedText><ArrowRight size={14} aria-hidden="true" /></a></div>
          <div className={`sh-founder__grid${founderPortrait ? ' sh-founder__grid--with-portrait' : ''}`}>
            {founderPortrait && <figure className="sh-founder__portrait">
              <img src={founderPortrait} alt={founder.portraitAlt || founder.name} width="800" height="1000" loading="lazy" />
              <figcaption>{founder.name}<span>{founder.role}</span></figcaption>
            </figure>}
            <h2 id="leadership-title">{founderReady ? founder.name : <><LocalizedText>{"The people behind"}</LocalizedText><br /><em><LocalizedText>{"the vision."}</LocalizedText></em></>}</h2>
            <div className="sh-founder__copy">
              {founderReady ? <><p className="sh-lead">{founder.role}</p><p>{founder.biography}</p></> : <><p className="sh-lead"><LocalizedText>{"Every company story begins with its people."}</LocalizedText></p><p><LocalizedText>{"The founder’s name, role and biography will be introduced here following client confirmation, alongside an approved portrait."}</LocalizedText></p></>}
              <a className="sh-text-link" href="#our-approach"><LocalizedText>{"Discover the Spoorthy approach "}</LocalizedText><ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </PageContainer>
        <SectionBackdrop image={sectionPhotos.studio} />
      </section>

    </div>
    <ClientTestimonials testimonials={testimonials} brand="Spoorthy Infra" />
    <div className="sh-story">
      <SectionWrapper id="our-approach" className="sh-about"><PageContainer>
        <div data-story-section="about" className="sh-about__grid"><div><Eyebrow number="01"><LocalizedText>{"About Spoorthy"}</LocalizedText></Eyebrow><h2>{t('One idea.')}<br /><em>{t('Every detail connected.')}</em></h2></div><div className="sh-about__copy"><p className="sh-lead">{t('Planning, design and construction, connected.')}</p><p>{t('Explore architectural concepts and 3D studies, or share your project brief with Spoorthy Infra.')}</p></div></div>
        <figure className="sh-about__image"><img src="/assets/spoorthi/design-studio.webp" alt="Illustrative architectural model, drawings and material samples on a studio worktable" width="1536" height="1024" loading="lazy" /><figcaption><LocalizedText>{"Plan / Form / Material / Space"}</LocalizedText><span><LocalizedText>{"Design process illustration"}</LocalizedText></span></figcaption></figure>
      </PageContainer></SectionWrapper>

      <SectionWrapper id="milestones" className="sh-milestones" backdrop={sectionPhotos.studio}><PageContainer><div className="sh-milestones__grid" data-story-section="milestones"><div><Eyebrow number="02"><LocalizedText>{"Achievements & milestones"}</LocalizedText></Eyebrow><h2><LocalizedText>{"A story recorded"}</LocalizedText><br /><em><LocalizedText>{"with care."}</LocalizedText></em></h2></div><div className="sh-timeline">{milestones.length ? milestones.map((item, index) => <article key={`${item.title}-${index}`}><span>{item.date}</span><h3><LocalizedText>{item.title}</LocalizedText></h3><p><LocalizedText>{item.description}</LocalizedText></p></article>) : <article><h3><LocalizedText>{"Milestone record pending."}</LocalizedText></h3><p><LocalizedText>{"Verified company milestones, credentials and achievements are awaiting client confirmation. Approved records will appear here with their dates and context."}</LocalizedText></p></article>}</div></div></PageContainer></SectionWrapper>

      <SectionWrapper id="services" className="sh-capabilities"><PageContainer><div data-story-section="capabilities"><div className="sh-section-head"><div><Eyebrow number="03"><LocalizedText>{"Construction capabilities"}</LocalizedText></Eyebrow><h2><LocalizedText>{"From the plan."}</LocalizedText><br /><em><LocalizedText>{"Into perspective."}</LocalizedText></em></h2></div><p><LocalizedText>{"Explore the services presented across Spoorthy’s construction, design and spatial experience pages."}</LocalizedText></p></div><div className="sh-service-list">{visibleServices.map(service => <Link key={service.number} to={service.path}><span>{service.number}</span><h3><LocalizedText>{service.title}</LocalizedText></h3><p><LocalizedText>{service.description}</LocalizedText></p><ArrowUpRight size={24} strokeWidth={1.2} aria-hidden="true" /></Link>)}</div>
        <div className="sh-spatial"><Link to={paths.vr} className="sh-spatial__image" aria-label="Explore the interactive spatial concept"><img src="/assets/spoorthi/spatial.webp" alt="Illustrative stone and timber interior framing a naturally lit room" width="1536" height="1024" loading="lazy" /></Link><div><Eyebrow><LocalizedText>{"See it before you build it"}</LocalizedText></Eyebrow><h3><LocalizedText>{"Step into the details."}</LocalizedText></h3><p><LocalizedText>{"Explore scale, light and materials in an interactive spatial concept. No headset needed."}</LocalizedText></p><Link to={paths.vr} className="sh-text-link"><LocalizedText>{"Explore the spatial experience "}</LocalizedText><ArrowUpRight size={18} aria-hidden="true" /></Link></div></div>
        <div className="sh-faq"><h3>{t('Before we begin.')}</h3><div>{faqs.map(([question, answer]) => <details key={question}><summary>{t(question)}<span aria-hidden="true">+</span></summary><p>{t(answer)}</p></details>)}</div></div></div>
      </PageContainer></SectionWrapper>

      <section className="sh-contact" id="start-a-conversation" data-story-section="contact" aria-labelledby="contact-title"><PageContainer><Eyebrow number="04"><LocalizedText>{"A conversation is the first step"}</LocalizedText></Eyebrow><div className="sh-contact__grid"><h2 id="contact-title"><LocalizedText>{"Space for"}</LocalizedText><br /><em><LocalizedText>{"your next idea."}</LocalizedText></em></h2><div><p><LocalizedText>{"A site, a brief, or a question. Tell us what you have in mind and explore the next step with Spoorthy."}</LocalizedText></p><HomeLink to={paths.contact}><LocalizedText>{"Discuss your project"}</LocalizedText></HomeLink><span><LocalizedText>{"Architecture / Construction / Spatial experience"}</LocalizedText></span></div></div><div className="sh-brand-rule" aria-hidden="true"><i /><i /><i /><i /></div></PageContainer><SectionBackdrop image={sectionPhotos.architecture} /></section>
    </div>
  </div>
}
export default SpoorthiHomePage
