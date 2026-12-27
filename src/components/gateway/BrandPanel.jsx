import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../common/languageContext.js'
import BrandIdentity from '../layout/BrandIdentity.jsx'

const presentation = {
  spoorthi: {
    label: 'Building tomorrow',
    title: ['With Strength', 'and Structure'],
    description: 'From concept to completion, we build spaces that stand the test of time.',
    cta: 'Explore Spoorthy',
    categories: ['Civil construction', 'Infrastructure', 'Commercial spaces'],
  },
  tejes: {
    label: 'Spaces that inspire',
    title: ['Thoughtful Interiors', 'for Modern Living'],
    description: 'We design beautiful, functional and personalised spaces that feel like home.',
    cta: 'Explore Tejas',
    categories: ['Residential', 'Commercial', 'Interior design'],
  },
}

function BrandPanel({ brand }) {
  const { t } = useLanguage()
  const content = presentation[brand.id]
  return <Link className={`gateway-panel gateway-panel--${brand.id}`} id={`gateway-${brand.id}`} to={brand.routeBase} aria-label={content.cta}>
    <div className="gateway-panel__photograph" aria-hidden="true"><img className="gateway-panel__image" src="/assets/gateway/approved-background-1536.webp" srcSet="/assets/gateway/approved-background-1024.webp 1024w, /assets/gateway/approved-background-1536.webp 1536w" sizes="(max-width: 700px) 200vw, 100vw" alt="" width="1536" height="1024" fetchPriority="high" /></div>
    <BrandIdentity brandId={brand.id} className="gateway-panel__logo" />
    <div className="gateway-panel__content">
      <div className="gateway-panel__heading"><p className="gateway-panel__industry">{t(content.label)}</p><h2>{t(content.title[0])}<br />{t(content.title[1])}</h2></div>
      <p className="gateway-panel__descriptor">{t(content.description)}</p>
      <span className="gateway-panel__cta">{t(content.cta)}<ArrowRight size={18} strokeWidth={1.2} aria-hidden="true" /></span>
    </div>
    <ul className="gateway-panel__categories" aria-label={`${brand.name} focus areas`}>{content.categories.map(category => <li key={category}>{t(category)}</li>)}</ul>
  </Link>
}
export default BrandPanel
