import LocalizedText from '../common/LocalizedText.jsx'
import { NavLink } from 'react-router-dom'

function MobileMenu({ id, brandName, items = [], cta, switchBrand, adminLink, onNavigate }) {
  return (
    <nav className="mobile-navigation__panel" id={id} aria-label={`${brandName} mobile navigation`}>
      {items.map((item) => <NavLink key={item.path} end={item.end} to={item.path} onClick={onNavigate}><LocalizedText>{item.label}</LocalizedText></NavLink>)}
      {adminLink && <NavLink className="mobile-navigation__admin" to={adminLink.path} onClick={onNavigate}><LocalizedText>{adminLink.label}</LocalizedText></NavLink>}
      {switchBrand && <NavLink className="mobile-navigation__switch" to={switchBrand.path} onClick={onNavigate}><LocalizedText>{"Switch to "}</LocalizedText><LocalizedText>{switchBrand.label}</LocalizedText></NavLink>}
      {cta && <NavLink className="mobile-navigation__cta" to={cta.path} onClick={onNavigate}><LocalizedText>{cta.label}</LocalizedText></NavLink>}
    </nav>
  )
}

export default MobileMenu
