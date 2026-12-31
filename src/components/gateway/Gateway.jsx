import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { brands } from '../../brands/index.js'
import { routePaths } from '../../data/routePaths.js'
import { furnitureConceptHero } from '../../data/shared/furnitureCollection.js'
import FurnitureCollectionLogo from '../common/FurnitureCollectionLogo.jsx'
import ConstructionComparison from './ConstructionComparison.jsx'
import BrandPanel from './BrandPanel.jsx'
import '../../styles/gateway.css'
import { LanguageSwitch } from '../common/LanguageProvider.jsx'
import { useLanguage } from '../common/languageContext.js'

const gatewayBrands = [brands.spoorthi, brands.tejes]
const centeredRange = 10

function Gateway() {
  const { t } = useLanguage()
  const [position, setPosition] = useState(50)
  // Give both brands a stable layout around the center of the comparison.
  const revealProgress = Math.max(0, (Math.abs(position - 50) - centeredRange) / (50 - centeredRange))
  const secondaryOpacity = Math.max(0, 1 - 4 * revealProgress)
  const highlightedBrand = revealProgress > 0 ? (position > 50 ? 'spoorthi' : 'tejes') : undefined
  return <main className="gateway" id="gateway-content" tabIndex="-1"
    data-highlight={highlightedBrand} data-spotlight={secondaryOpacity === 0 ? '' : undefined}
    style={{ '--gateway-reveal-progress': revealProgress, '--gateway-secondary-opacity': secondaryOpacity }}>
    <div className="gateway__top">
      <header className="gateway__intro"><h1>{t('Two visions')} <span aria-hidden="true">•</span> {t('One journey')}</h1></header>
      <div className="gateway-language"><LanguageSwitch /></div>
    </div>
    <ConstructionComparison position={position} setPosition={setPosition} />
    <div className="gateway__panels">{gatewayBrands.map(brand => <BrandPanel key={brand.id} brand={brand} />)}</div>
    <Link className="gateway-collection" to={routePaths.tejes.furniture}>
      <img className="gateway-collection__photo" src={furnitureConceptHero.mobileImage} alt="" width="72" height="64" loading="lazy" decoding="async" />
      <span className="gateway-collection__copy">
        <FurnitureCollectionLogo className="gateway-collection__logo" />
        <span>{t('Explore furniture')}</span>
      </span>
      <ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" />
    </Link>
    <small className="gateway__copyright">© {new Date().getFullYear()} {t('Spoorthy Infra & Tejas Interiors. All rights reserved.')}</small>
  </main>
}
export default Gateway
