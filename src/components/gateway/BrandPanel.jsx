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
  return <Link className={`gateway-panel gateway-panel--${brand.id}`} id={`gateway-${brand.id}`} to={brand.routeBase} aria-label={t(content.cta)}>
    <BrandIdentity brandId={brand.id} className="gateway-panel__logo" onDark />
    <div className="gateway-panel__content">
      <div className="gateway-panel__heading">
        <p className="gateway-panel__industry">{t(content.label)}</p>
        <h2><span className="gateway-panel__title-line">{t(content.title[0])}</span>{' '}<span className="gateway-panel__title-line">{t(content.title[1])}</span></h2>
      </div>
      <p className="gateway-panel__descriptor">{t(content.description)}</p>
      <span className="gateway-panel__cta">{t(content.cta)}<ArrowRight size={18} strokeWidth={1.2} aria-hidden="true" /></span>
    </div>
    <ul className="gateway-panel__categories" aria-label={`${brand.name} focus areas`}>{content.categories.map(category => <li key={category}>{t(category)}</li>)}</ul>
  </Link>
}
export default BrandPanel
