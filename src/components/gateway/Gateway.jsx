import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { brands } from '../../brands/index.js'
import { routePaths } from '../../data/routePaths.js'
import { furnitureCollectionLabel, furnitureConceptHero } from '../../data/shared/furnitureCollection.js'
import ConstructionComparison from './ConstructionComparison.jsx'
import BrandPanel from './BrandPanel.jsx'
import '../../styles/gateway.css'
import { LanguageSwitch } from '../common/LanguageProvider.jsx'
import { useLanguage } from '../common/languageContext.js'

const gatewayBrands = [brands.spoorthi, brands.tejes]

function Gateway() {
  const { t } = useLanguage()
  return <main className="gateway" id="gateway-content" tabIndex="-1">
    <div className="gateway__top">
      <header className="gateway__intro"><h1>{t('Two visions')} <span aria-hidden="true">•</span> {t('One journey')}</h1></header>
      <div className="gateway-language"><LanguageSwitch /></div>
    </div>
    <ConstructionComparison />
    <div className="gateway__panels">{gatewayBrands.map(brand => <BrandPanel key={brand.id} brand={brand} />)}</div>
    <Link className="gateway-collection" to={routePaths.tejes.furniture}>
      <img src={furnitureConceptHero.mobileImage} alt="" width="72" height="64" loading="lazy" decoding="async" />
      <span className="gateway-collection__copy">
        <strong>{t(furnitureCollectionLabel)}</strong>
        <span>{t('Explore furniture')}</span>
      </span>
      <ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" />
    </Link>
  </main>
}
export default Gateway
