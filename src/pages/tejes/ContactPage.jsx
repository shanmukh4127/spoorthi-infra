import LocalizedText from '../../components/common/LocalizedText.jsx'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import TejesContactEnquiryForm from '../../components/tejes/TejesContactEnquiryForm.jsx'
import { routePaths } from '../../data/routePaths.js'
import { contactPageMedia, tejesContactDetails } from '../../data/tejes/contactPage.js'
import { ProjectPhoto, TejesProjectsFooter } from './ProjectsPage.jsx'
import '../../styles/tejes-contact.css'
import ConsultationRequest from '../../components/common/ConsultationRequest.jsx'
import { useLanguage } from '../../components/common/languageContext.js'

function ContactPhoto({ media, ...props }) {
  return <ProjectPhoto image={media.image} alt={media.alt} {...props} />
}

function ContactInfoRow({ icon: Icon, label, value, pending, href }) {
  return <div className="tc-info-row"><Icon size={26} strokeWidth={1.3} aria-hidden="true" /><div><p className="tc-label"><LocalizedText>{label}</LocalizedText></p>{value ? href ? <a href={href}>{value}</a> : <p>{value}</p> : <p className="tc-pending"><LocalizedText>{pending}</LocalizedText></p>}</div></div>
}

function safeExternalUrl(value) {
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : null } catch { return null }
}

export default function ContactPage() {
  const { t } = useLanguage()
  const [params] = useSearchParams()
  const furnitureInterest = params.get('furniture')?.trim().slice(0, 100) || ''
  const details = tejesContactDetails
  const mapUrl = details.address ? safeExternalUrl(details.mapUrl) : null
  const socials = details.socialLinks.filter(item => safeExternalUrl(item.url))
  return <div className="th-home tp-page tc-page">
    
    <section className="tc-hero" aria-labelledby="contact-title">
      <ContactPhoto media={contactPageMedia.hero} className="tc-hero-photo" eager sizes="(max-width: 600px) 100vw, 76vw" />
      <svg className="tc-hero-shape" viewBox="0 0 1440 590" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H420C450 85 491 170 520 260C578 439 616 573 838 590H0Z" fill="var(--brand-bg-primary)" /><path d="M0 575C213 543 275 589 420 547C605 493 659 591 866 590" fill="none" stroke="var(--brand-accent)" strokeWidth="2" /></svg>
      <Link className="tc-back" to={routePaths.tejes.home}><ArrowLeft size={12} aria-hidden="true" /><LocalizedText>{" Back to home"}</LocalizedText></Link>
      <div className="tc-hero-copy"><p className="tc-label"><LocalizedText>{"Let’s connect"}</LocalizedText></p><h1 id="contact-title"><LocalizedText>{"Ideas to"}</LocalizedText><br /><LocalizedText>{"real spaces"}</LocalizedText></h1><p><LocalizedText>{"Every great space begins with a conversation. Whether you have a clear vision or just an idea, we’re here to listen and bring your space to life."}</LocalizedText></p><a className="tc-signature" href="#contact-enquiry"><LocalizedText>{"Your Space"}</LocalizedText><br /><span><LocalizedText>{"Our Priority"}</LocalizedText></span></a></div>
      <p className="tc-hero-services"><LocalizedText>{"Interior design "}</LocalizedText><span>/</span><LocalizedText>{" Space planning "}</LocalizedText><span>/</span><LocalizedText>{" Execution"}</LocalizedText></p>
      <span className="tc-hero-index" aria-hidden="true">01<br />—</span>
    </section>

    <ConsultationRequest brand="Tejas Interiors" />
    <section className="tc-enquiry-section" aria-label={t('Enquiry and contact information')}>
      <TejesContactEnquiryForm key={furnitureInterest} furnitureInterest={furnitureInterest} />
      <aside className="tc-information" aria-labelledby="contact-information-title"><p className="tc-label"><LocalizedText>{"Reach us"}</LocalizedText></p><h2 id="contact-information-title"><LocalizedText>{"Contact"}</LocalizedText><br /><LocalizedText>{"information"}</LocalizedText></h2><span className="tc-short-rule" />
        <ContactInfoRow icon={Phone} label="Call us" value={details.phone} href={details.phone ? `tel:${details.phone.replace(/[^\d+]/g, '')}` : null} pending="Phone number to be confirmed" />
        <ContactInfoRow icon={Mail} label="Email us" value={details.email} href={details.email ? `mailto:${details.email}` : null} pending="Email address to be confirmed" />
        <ContactInfoRow icon={MapPin} label="Visit our studio" value={details.address} pending="Studio address to be confirmed" />
        <ContactInfoRow icon={Clock3} label="Studio hours" value={details.hours} pending="Business hours to be confirmed" />
        <div className="tc-social"><span className="tc-short-rule" /><p className="tc-label"><LocalizedText>{"Follow us"}</LocalizedText></p>{socials.length ? <nav aria-label="Tejas social profiles">{socials.map(item => <a key={item.label} href={safeExternalUrl(item.url)} target="_blank" rel="noopener noreferrer"><LocalizedText>{item.label}</LocalizedText> <ArrowRight size={12} aria-hidden="true" /></a>)}</nav> : <p><LocalizedText>{"Confirmed social profiles will be added here."}</LocalizedText></p>}</div>
      </aside>
      <div className="tc-editorial"><ContactPhoto media={contactPageMedia.detail} sizes="(max-width: 600px) 100vw, 26vw" /><blockquote><LocalizedText>{"Spaces"}</LocalizedText><br /><LocalizedText>{"that feel"}</LocalizedText><br /><LocalizedText>{"like you."}</LocalizedText><span /></blockquote></div>
    </section>

    <section className="tc-studio-section" aria-labelledby="studio-title"><figure className="tc-studio-image"><ContactPhoto media={contactPageMedia.studio} sizes="(max-width: 600px) 100vw, 32vw" /><figcaption><LocalizedText>{"Architectural concept · Studio photograph to be supplied"}</LocalizedText></figcaption></figure><div className="tc-studio-copy"><p className="tc-label"><LocalizedText>{"Our studio"}</LocalizedText></p><h2 id="studio-title"><LocalizedText>{"Visit our"}</LocalizedText><br /><LocalizedText>{"design studio"}</LocalizedText></h2><p><LocalizedText>{"A place to explore ideas, materials and the possibilities for your space."}</LocalizedText></p><div className="tc-studio-fact"><MapPin size={18} strokeWidth={1.3} aria-hidden="true" /><p>{details.address || 'Studio address awaiting confirmation.'}</p></div><div className="tc-studio-fact"><Clock3 size={18} strokeWidth={1.3} aria-hidden="true" /><p>{details.hours || 'Visiting hours will be shared once confirmed.'}</p></div>{mapUrl ? <a className="tc-button tc-button-outline" href={mapUrl} target="_blank" rel="noopener noreferrer"><LocalizedText>{"Get directions "}</LocalizedText><ArrowRight size={14} aria-hidden="true" /></a> : <p className="tc-location-note"><LocalizedText>{"Directions will be available once the studio location is confirmed."}</LocalizedText></p>}</div><div className="tc-location-panel"><div className="tc-location-lines" aria-hidden="true" /><MapPin size={40} strokeWidth={1.2} aria-hidden="true" /><p className="tc-label"><LocalizedText>{"Studio location"}</LocalizedText></p><h3>{details.address || <><LocalizedText>{"A new conversation."}</LocalizedText><br /><LocalizedText>{"A place to begin."}</LocalizedText></>}</h3><p>{details.address ? 'Use the confirmed studio address to plan your visit.' : 'Location details are awaiting confirmation.'}</p>{mapUrl && <a href={mapUrl} target="_blank" rel="noopener noreferrer"><LocalizedText>{"View studio on map "}</LocalizedText><ArrowRight size={13} aria-hidden="true" /></a>}</div></section>

    <section className="tc-closing" aria-labelledby="contact-closing-title"><ContactPhoto media={contactPageMedia.closing} sizes="100vw" /><div><p className="tc-label"><LocalizedText>{"Start your journey"}</LocalizedText></p><h2 id="contact-closing-title"><LocalizedText>{"Let’s create"}</LocalizedText><br /><LocalizedText>{"beautiful spaces"}</LocalizedText><br /><LocalizedText>{"together"}</LocalizedText></h2></div><div className="tc-closing-copy"><p><LocalizedText>{"Ready to transform your space?"}</LocalizedText><br /><LocalizedText>{"Share your ideas and take the first step"}</LocalizedText><br /><LocalizedText>{"towards a home that feels like you."}</LocalizedText></p><a className="tc-button" href="#contact-enquiry"><LocalizedText>{"Start your enquiry "}</LocalizedText><ArrowRight size={14} aria-hidden="true" /></a></div></section>
    <TejesProjectsFooter activePage="contact" />
  </div>
}
