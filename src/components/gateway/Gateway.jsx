import LocalizedText from '../common/LocalizedText.jsx'
import { brands } from '../../brands/index.js'
import ConstructionComparison from './ConstructionComparison.jsx'
import BrandPanel from './BrandPanel.jsx'
import '../../styles/gateway.css'
import { LanguageSwitch } from '../common/LanguageProvider.jsx'
import { useLanguage } from '../common/languageContext.js'

const gatewayBrands = [brands.spoorthi, brands.tejes]

function ScrollMark() {
  return <><span className="gateway__mouse"><i /></span><span><LocalizedText>{"Scroll down"}</LocalizedText></span></>
}

function Gateway() {
  const { t } = useLanguage()
  return <main className="gateway" id="gateway-content" tabIndex="-1">
    <div className="gateway__top">
      <header className="gateway__intro"><h1>{t('Two visions')} <span aria-hidden="true">•</span> {t('One journey')}</h1></header>
      <div className="gateway-language"><LanguageSwitch /></div>
    </div>
    <ConstructionComparison />
    <div className="gateway__panels">{gatewayBrands.map(brand => <BrandPanel key={brand.id} brand={brand} />)}</div>
    <div className="gateway__scroll" aria-hidden="true"><ScrollMark /></div>
  </main>
}
export default Gateway
