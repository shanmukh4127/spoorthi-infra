import LocalizedText from '../common/LocalizedText.jsx'
import { TextLink } from '../common/index.js'

function DesktopNav({ brandName, items = [], cta }) {
  return (
    <nav className="brand-header__navigation" aria-label={`${brandName} primary navigation`}>
      {items.map((item) => <TextLink key={item.path} to={item.path} end={item.end} variant="navigation"><LocalizedText>{item.label}</LocalizedText></TextLink>)}
      {cta && <TextLink to={cta.path} variant="arrow" className="brand-header__cta"><LocalizedText>{cta.label}</LocalizedText></TextLink>}
    </nav>
  )
}

export default DesktopNav
