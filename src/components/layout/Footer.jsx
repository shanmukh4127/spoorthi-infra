import LocalizedText from '../common/LocalizedText.jsx'
import SectionBackdrop from '../common/SectionBackdrop.jsx'
import { NavLink } from 'react-router-dom'
import PageContainer from './PageContainer.jsx'
import BrandIdentity from './BrandIdentity.jsx'
import SocialLinks from './SocialLinks.jsx'
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import { contactPlaceholder } from '../../data/shared/contact.js'
import { sectionPhotos } from '../../data/shared/sectionPhotos.js'

function Footer({ brand, navigation = [], config }) {
  const primaryCta = brand.primaryCta
  const exploreLinks = navigation.filter((item) => item.path !== primaryCta?.path)

  if (brand.id === 'spoorthi') return <footer className="spoorthi-footer"><PageContainer>
    <div className="spoorthi-footer__grid">
    <div className="spoorthi-footer__about"><NavLink to={brand.routeBase} aria-label="Spoorthy Infra home"><BrandIdentity brandId={brand.id} className="brand-footer__logo" loading="lazy" onDark /></NavLink><p><LocalizedText>{"Thoughtful architecture."}</LocalizedText><br /><LocalizedText>{"Purposeful construction."}</LocalizedText><br /><LocalizedText>{"Spaces for what comes next."}</LocalizedText></p></div>
      <nav aria-label="Spoorthy Infra footer navigation"><h2><LocalizedText>{"Explore Spoorthy"}</LocalizedText></h2>{exploreLinks.map(item => <NavLink key={item.path} to={item.path} end={item.end}><LocalizedText>{item.label}</LocalizedText></NavLink>)}</nav>
      <div className="spoorthi-footer__contact">
        <h2><LocalizedText>{"Let’s start a conversation"}</LocalizedText></h2>
        <p><LocalizedText>{"Your next great space starts with an idea."}</LocalizedText></p>
        {contactPlaceholder.email && <a className="spoorthi-footer__email" href={`mailto:${contactPlaceholder.email}`}>{contactPlaceholder.email}</a>}
        <br />
        <NavLink className="spoorthi-footer__project" to={primaryCta.path}><LocalizedText>{"Discuss your project "}</LocalizedText><ArrowUpRight size={15} aria-hidden="true" /></NavLink>
        {brand.socialLinks?.length > 0 && (
          <nav className="spoorthi-footer__social" aria-label="Spoorthy Infra social profiles">
            <SocialLinks links={brand.socialLinks} />
          </nav>
        )}
      </div>
    </div>
    <div className="spoorthi-footer__bottom"><span>© {new Date().getFullYear()}<LocalizedText>{" Spoorthy Infra. All rights reserved."}</LocalizedText></span><NavLink to="/tejes"><LocalizedText>{"Discover Tejas Interiors "}</LocalizedText><ArrowUpRight size={12} aria-hidden="true" /></NavLink><a href="#main-content"><LocalizedText>{"Back to top "}</LocalizedText><ArrowUp size={12} aria-hidden="true" /></a></div>
  </PageContainer><SectionBackdrop image={sectionPhotos.architecture} /></footer>

  return (
    <footer className={`brand-footer brand-footer--${brand.id}`}>
      <PageContainer>
        <div className="brand-footer__intro">
          <div>
            <NavLink to={brand.routeBase} aria-label={`${brand.name} home`}><BrandIdentity brandId={brand.id} className="brand-footer__logo" loading="lazy" onDark /></NavLink>
            <p className="type-body-large">{config.contactLabel}</p>
          </div>
          {primaryCta && <NavLink className="ui-button ui-button--secondary" to={primaryCta.path}><LocalizedText>{primaryCta.label}</LocalizedText></NavLink>}
        </div>
        <div className="brand-footer__grid">
          <nav aria-label={`${brand.name} footer navigation`}>
            <p className="type-label"><LocalizedText>{"Explore"}</LocalizedText></p>
            {exploreLinks.map((item) => <NavLink key={item.path} end={item.end} to={item.path}><LocalizedText>{item.label}</LocalizedText></NavLink>)}
          </nav>
          <nav aria-label={`${brand.name} contact navigation`}>
            <p className="type-label"><LocalizedText>{"Contact"}</LocalizedText></p>
            {primaryCta && <NavLink to={primaryCta.path}><LocalizedText>{primaryCta.label}</LocalizedText></NavLink>}
            <SocialLinks links={brand.socialLinks} />
          </nav>
        </div>
        <div className="brand-footer__bottom">
          <span>© {new Date().getFullYear()} {brand.name}</span>
          <span>{config.legalLinks?.length ? config.legalLinks.map((item) => item.label).join(' · ') : 'All rights reserved'}</span>
        </div>
      </PageContainer>
      <SectionBackdrop image={sectionPhotos.interiors} />
    </footer>
  )
}

export default Footer
