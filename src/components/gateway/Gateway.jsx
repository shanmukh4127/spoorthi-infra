import LocalizedText from '../common/LocalizedText.jsx'
import { brands } from '../../brands/index.js'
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
    <header className="gateway__intro"><h1>{t('Two visions')} <span aria-hidden="true">•</span> {t('One journey')}</h1></header>
    <div className="gateway-language"><LanguageSwitch /></div>
    <div className="gateway__panels">{gatewayBrands.map(brand => <BrandPanel key={brand.id} brand={brand} />)}</div>
    <div className="gateway__divider" aria-hidden="true" />
    <div className="gateway__scroll gateway__scroll--desktop" aria-hidden="true"><ScrollMark /></div>
    <a className="gateway__scroll gateway__scroll--mobile" href="#gateway-tejes" aria-label="Scroll to Tejes Interiors"><ScrollMark /></a>
  </main>
}
export default Gateway
