import LocalizedText from '../../components/common/LocalizedText.jsx'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import TejesFeaturedProjects from '../../components/tejes/TejesFeaturedProjects.jsx'
import { routePaths } from '../../data/routePaths.js'
import { tejasHomeHero, tejasMobileHero } from '../../data/shared/homepageHero.js'
import '../../styles/tejes-static-home.css'
import { useLanguage } from '../../components/common/languageContext.js'

export default function TejesHomePage() {
  const { t } = useLanguage()
  return <div className="tejes-static-home">
    <section className="tsh-hero" aria-labelledby="tejes-static-title">
      <div className="tsh-hero__copy">
        <p className="tsh-eyebrow"><LocalizedText>{"Tejas Interiors / Considered spaces"}</LocalizedText></p>
        <h1 id="tejes-static-title">{t('A feeling.')}<br /><em>{t('Before a word.')}</em></h1>
        <p>{t('Explore interiors shaped by proportion, material and light.')}</p>
        <div className="tsh-actions"><a className="tsh-button" href="#tejes-featured-projects">{t('Explore projects')} <ArrowDown size={16} aria-hidden="true" /></a><Link className="tsh-link" to={routePaths.tejes.contact}>{t('Discuss your space')} <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      </div>
      <figure className="tsh-hero__visual"><picture><source {...tejasMobileHero} /><img {...tejasHomeHero} width="1672" height="1024" alt="Illustrative interior with warm natural materials and softly lit architectural details" fetchPriority="high" /></picture><figcaption><span><LocalizedText>{"Light. Material. Atmosphere."}</LocalizedText></span><small><LocalizedText>{"Illustrative concept · Not a client project"}</LocalizedText></small></figcaption></figure>
    </section>
    <TejesFeaturedProjects />
  </div>
}
