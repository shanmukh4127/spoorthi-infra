import { ArrowDown } from 'lucide-react'
import LocalizedText from './LocalizedText.jsx'

export default function HomepageProjectIndex({ projects }) {
  if (projects.length === 0) return null

  return (
    <>
      <a className="tfp-home-stage-link" href={`#featured-${projects[0].id}`}><LocalizedText>Explore the design stages</LocalizedText><ArrowDown size={16} aria-hidden="true" /></a>
      <ul className="tfp-home-index">
        {projects.map(project => {
          const cover = project.image
          const src = project.coverImage || cover?.src || project.visualizationImages[0]?.image.src
          return <li key={project.id}>
            <a href={`#featured-${project.id}`}>
              {src && <img src={src} alt="" width={cover?.width ?? 1600} height={cover?.height ?? 1000} loading="lazy" decoding="async" />}
              <span><strong>{project.title}</strong>{(project.location || project.category) && <small>{project.location || project.category}</small>}</span>
            </a>
          </li>
        })}
      </ul>
    </>
  )
}
