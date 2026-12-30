import LocalizedText from '../../components/common/LocalizedText.jsx'
import SectionBackdrop from '../../components/common/SectionBackdrop.jsx'
import { sectionPhotos } from '../../data/shared/sectionPhotos.js'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { TejesWordmark } from '../../components/tejes/TejesHomeMenu.jsx'
import { routePaths } from '../../data/routePaths.js'
import { projectsPage } from '../../data/tejes/projectArchive.js'
import usePublicProjects from '../../data/usePublicProjects.js'
import { publicTejesProject } from '../../data/tejes/publicProjectDetail.js'
import { ShortlistButton, ShortlistPanel, ShortlistPrompt } from '../../components/common/ProjectShortlist.jsx'
import '../../styles/tejes-home-reference.css'
import '../../styles/tejes-projects-archive.css'

export function ProjectPhoto({ image, alt, className = '', eager = false, sizes = '(max-width: 600px) 100vw, 50vw' }) {
  if (!image?.src) return <div className={`tp-photo tp-photo--missing ${className}`} role="img" aria-label="Project image not yet added"><LocalizedText>{"Project image not yet added"}</LocalizedText></div>
  return <img className={`tp-photo ${className}`} src={image.src} srcSet={image.srcSet} sizes={sizes}
    width={image.width} height={image.height} style={{ objectPosition: image.focalPoint }} alt={alt}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
}

function ProjectFacts({ project }) {
  const rows = [
    ['Project type', project.projectType],
    ['Design scope', project.designScope],
    ['Spaces', project.spaces],
    ['Project status', project.status],
  ].filter(([, value]) => value)
  if (!rows.length) return null
  return <dl className="tp-facts">{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
}

function ProjectLink({ project }) {
  return <Link className="tp-project-link" to={project.detailRoute}><LocalizedText>{"View project "}</LocalizedText><ArrowRight size={13} aria-hidden="true" /></Link>
}

export function TejesProjectsFooter({ activePage = 'projects' }) {
  return <footer className="th-section th-footer tp-footer">
    <TejesWordmark onDark />
    <nav aria-label="Tejas footer"><Link to={`${routePaths.tejes.home}#tejes-about`}><LocalizedText>{"About"}</LocalizedText></Link><Link to={routePaths.tejes.interiorDesign}><LocalizedText>{"Services"}</LocalizedText></Link><Link to={routePaths.tejes.projects} aria-current={activePage === 'projects' ? 'page' : undefined}><LocalizedText>{"Projects"}</LocalizedText></Link><Link to={routePaths.tejes.contact} aria-current={activePage === 'contact' ? 'page' : undefined}><LocalizedText>{"Contact"}</LocalizedText></Link></nav>
    <div><p><LocalizedText>{"Interior design "}</LocalizedText><span>|</span><LocalizedText>{" Spatial design "}</LocalizedText><span>|</span><LocalizedText>{" 3D visualization "}</LocalizedText><span>|</span><LocalizedText>{" Materials "}</LocalizedText><span>|</span><LocalizedText>{" Execution"}</LocalizedText></p><small>© {new Date().getFullYear()}<LocalizedText>{" Tejas Interiors. All rights reserved."}</LocalizedText></small></div>
    <SectionBackdrop image={sectionPhotos.interiors} />
  </footer>
}

function ProjectCard({ project }) {
  return <article className="tp-grid-card" aria-labelledby={`${project.id}-title`}>
    <Link className="tp-grid-image" to={project.detailRoute} aria-label={`View ${project.title}`}><ProjectPhoto image={project.image} alt={project.alt} sizes="(max-width: 600px) 88vw, (max-width: 1024px) 44vw, (min-width: 1440px) 22vw, 29vw" /></Link>
    <p className="tp-kicker">{project.category}</p><h3 id={`${project.id}-title`}><Link to={project.detailRoute}>{project.title}</Link></h3><p className="tp-description">{project.description}</p><ProjectFacts project={project} /><ProjectLink project={project} /><ShortlistButton id={project.id} />
  </article>
}

export default function ProjectsPage() {
  const { projects, status } = usePublicProjects()
  const visible = projects.filter(project => project.brand === 'Tejas Interiors').map(record => publicTejesProject({ ...record, coverImage: record.coverImage || record.finalOutputImage || record.threeDImage || record.twoDImage }))
  return <div className="th-home tp-page">
    

    <section className="tp-hero" aria-labelledby="projects-title">
      <ProjectPhoto image={projectsPage.hero.image} alt={projectsPage.hero.alt} className="tp-hero-photo" eager sizes="(max-width: 600px) 100vw, 67vw" />
      <div className="tp-hero-veil" aria-hidden="true" />
      <div className="tp-hero-copy"><p className="tp-kicker">{projectsPage.hero.eyebrow}</p><h1 id="projects-title">{projectsPage.hero.title}</h1><p>{projectsPage.hero.introduction}</p><div className="tp-hero-meta"><span><LocalizedText>{"Selected work"}</LocalizedText></span><span><LocalizedText>{"Tejas Interiors"}</LocalizedText></span></div></div>
    </section>

    {status !== 'ready' && <section className="tp-selected"><p role="status">{status === 'loading' ? 'Loading saved project collection…' : 'The project collection is temporarily unavailable. Please try again shortly.'}</p></section>}
    {status === 'ready' && <ShortlistPanel projects={visible} detailPath={routePaths.tejes.projectDetail} />}
    <section className="tp-selected" aria-labelledby="selected-heading">
      <div className="tp-selected-heading"><div><p className="tp-kicker"><LocalizedText>{"Selected work"}</LocalizedText></p><h2 id="selected-heading">{projectsPage.selectedHeading}</h2></div><span aria-hidden="true" /></div>
      <div className="tp-project-grid">{visible.map(project => <ProjectCard key={project.id} project={project} />)}</div>{status === 'ready' && !visible.length && <p role="status"><LocalizedText>{"No published projects are available yet."}</LocalizedText></p>}
      <p className="tp-evidence">{projectsPage.evidenceNote}</p>
    </section>

    <section className="tp-closing" aria-labelledby="closing-title"><div><p className="tp-kicker">{projectsPage.closing.eyebrow}</p><h2 id="closing-title">{projectsPage.closing.title}</h2></div><p>{projectsPage.closing.description}</p><Link className="tp-start" to={routePaths.tejes.contact}><LocalizedText>{"Start a project "}</LocalizedText><ArrowRight size={13} aria-hidden="true" /></Link></section>
    <TejesProjectsFooter />
    {status === 'ready' && <ShortlistPrompt projects={visible} collectionPath={routePaths.tejes.projects} />}
  </div>
}
