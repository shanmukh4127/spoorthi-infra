import LocalizedText from '../common/LocalizedText.jsx'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { createHomepageStory, getHomepageProjects } from '../../data/shared/homepageProjects.js'
import usePublicProjects from '../../data/usePublicProjects.js'
import { publicTejesProject } from '../../data/tejes/publicProjectDetail.js'
import { routePaths } from '../../data/routePaths.js'
import ProjectScrollStory from '../common/ProjectScrollStory.jsx'
import ClientTestimonials from '../common/ClientTestimonials.jsx'

const scrollStoryRevision = import.meta.hot ? (import.meta.hot.data.projectRevision ?? 0) + 1 : 0
if (import.meta.hot) import.meta.hot.data.projectRevision = scrollStoryRevision

const stages = [
  { key: 'twoDImages', copyKey: 'twoD', label: '2D design', title: 'First, a sense of space.', note: 'Illustrative planning study · Shared concept plan, not an approved project drawing' },
  { key: 'threeDImages', copyKey: 'threeD', label: '3D design', title: 'An idea takes dimension.', note: 'Illustrative spatial perspective' },
  { key: 'visualizationImages', copyKey: 'visualization', label: 'Final output', title: 'The atmosphere, resolved.', note: 'Final concept visualization · Not completed-project photography' },
]
const featuredCopy = {
  'signature-residence': {
    twoD: { heading: 'A plan for everyday living.', description: 'Living, dining and kitchen areas form the social heart of this concept plan. Furnished room layouts show how everyday movement can connect shared spaces with quieter places to rest.' },
    threeD: { heading: 'Giving the plan depth.', description: 'A low, sculptural table anchors the seating arrangement, while tall glazing opens the room toward greenery. Warm timber and soft upholstery give the spatial study a calm, welcoming character.' },
    visualization: { heading: 'Light brings it together.', description: 'Daylight draws out the grain of timber, the softness of pale seating and the weight of the stone table. This final visualization brings those textures into one quiet, garden-facing composition.' },
  },
  'harmony-home': {
    twoD: { heading: 'Room to cook, gather and move.', description: 'The planning study explores a clear connection between the kitchen, dining table and living area. Furniture placement gives shared routines room to flow, while keeping the quieter rooms easy to reach.' },
    threeD: { heading: 'Shared spaces, in perspective.', description: 'An open kitchen perspective tests the scale of timber joinery, the island and seating. Long sightlines toward the living space show how gathering areas can feel connected without losing definition.' },
    visualization: { heading: 'A warmer way to gather.', description: 'Pale upholstery, natural wood and a sculptural table soften the shared living space. The final concept image explores a warm material palette and a generous relationship with the garden.' },
  },
  'serenity-villa': {
    twoD: { heading: 'Space for a quieter rhythm.', description: 'The layout considers the balance between shared rooms and private retreat. Furniture outlines and circulation paths help test how resting, reading and everyday movement can fit within a considered residential plan.' },
    threeD: { heading: 'A retreat takes shape.', description: 'The bedroom perspective studies the relationship between the upholstered bed, full-height timber surfaces and natural light. Soft furnishings bring warmth, while built-in elements give the room a clear, calm structure.' },
    visualization: { heading: 'An atmosphere of ease.', description: 'Soft seating and a low stone table sit within a bright, nature-facing interior. This final visualization explores how layered neutral tones, gentle daylight and an open outlook can create a feeling of retreat.' },
  },
}


export default function TejesFeaturedProjects() {
  const { projects: publicProjects, testimonials, status } = usePublicProjects()
  const visibleProjects = getHomepageProjects(publicProjects, 'Tejes Interiors').map(record => {
    const story = createHomepageStory({ ...publicTejesProject(record), showcaseCopy: record.showcaseCopy || featuredCopy[record.id] })
    return { ...story.project, homepageCopy: story.copy, homepageStages: featuredCopy[record.id] ? stages : story.stages }
  })
  return <><section className="tfp" id="tejes-featured-projects" aria-labelledby="tejes-featured-title">
    <header className="tfp-intro"><p className="tfp-kicker"><LocalizedText>{"Tejes Interiors "}</LocalizedText><span><LocalizedText>{"A closer look"}</LocalizedText></span></p><div><h2 id="tejes-featured-title"><LocalizedText>{"From a first line."}</LocalizedText><br /><em><LocalizedText>{"To a lasting feeling."}</LocalizedText></em></h2><p><LocalizedText>{"Selected design studies. Follow each space from its planning idea to a three-dimensional view and the final imagined atmosphere."}</LocalizedText></p></div>{visibleProjects.length > 0 && <a className="tfp-intro-scroll" href={`#featured-${visibleProjects[0].id}`}><LocalizedText>{"Discover the collection "}</LocalizedText><ArrowDown size={17} aria-hidden="true" /></a>}</header>
    {status !== 'ready' && <p className="tejes-project-status" role="status">{status === 'loading' ? 'Loading the project journeys…' : 'The project journeys are temporarily unavailable.'}</p>}
    <div className="tejes-project-stories">{visibleProjects.map((project, index) => <ProjectScrollStory key={`${project.id}-${scrollStoryRevision}`} project={project} index={index} total={visibleProjects.length} stages={project.homepageStages} copy={project.homepageCopy} projectLinkLabel="Explore project" />)}</div>
    <footer className="tfp-closing"><p className="tfp-kicker"><LocalizedText>{"Your next chapter"}</LocalizedText></p><h2><LocalizedText>{"A space that feels"}</LocalizedText><br /><em><LocalizedText>{"like you."}</LocalizedText></em></h2><div><Link className="tfp-link" to={routePaths.tejes.contact}><LocalizedText>{"Start a conversation "}</LocalizedText><ArrowRight size={17} aria-hidden="true" /></Link><Link className="tfp-link" to={routePaths.tejes.projects}><LocalizedText>{"View all projects "}</LocalizedText><ArrowRight size={17} aria-hidden="true" /></Link></div><p className="tfp-concept"><LocalizedText>{"Tejes Interiors · Interior design & spatial storytelling"}</LocalizedText></p></footer>
  </section><ClientTestimonials testimonials={testimonials} brand="Tejes Interiors" /></>
}
