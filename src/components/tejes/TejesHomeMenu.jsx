import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { routePaths } from '../../data/routePaths.js'
import { furnitureCollectionLabel } from '../../data/shared/furnitureCollection.js'
import '../../styles/tejes-shared-header.css'
import { LanguageSwitch } from '../common/LanguageProvider.jsx'
import { useLanguage } from '../common/languageContext.js'
import { tejesBrand } from '../../brands/tejes.js'
import BrandIdentity from '../layout/BrandIdentity.jsx'
import SocialLinks from '../layout/SocialLinks.jsx'

const items = [
  ['Home', routePaths.gateway], ['Projects', routePaths.tejes.projects],
  [furnitureCollectionLabel, routePaths.tejes.furniture],
  ['Contact', routePaths.tejes.contact], ['Shift to Spoorthy', routePaths.spoorthi.home],
]

export function TejesWordmark({ onDark = false }) {
  const { t } = useLanguage()
  return <Link to={routePaths.tejes.home} className="th-wordmark" aria-label={t('Tejas Interiors home')}><BrandIdentity brandId="tejes" alt={t('Tejas Interiors')} onDark={onDark} /></Link>
}

export default function TejesHomeMenu({ initialOpen = false, navigationItems = items, navigationLabel = 'Tejas navigation' }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(initialOpen)
  const trigger = useRef(null), menu = useRef(null)
  const id = useId()
  useEffect(() => {
    if (!open) return
    const onKey = event => { if (event.key === 'Escape') { setOpen(false); trigger.current?.focus({ preventScroll: true }) } }
    const onPointer = event => { if (!menu.current?.contains(event.target)) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onPointer) }
  }, [open])
  const moveFocus = event => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    const links = [...menu.current.querySelectorAll('nav a')]
    const current = links.indexOf(document.activeElement)
    event.preventDefault(); setOpen(true)
    const index = event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 : event.key === 'ArrowDown' ? (current + 1) % links.length : current <= 0 ? links.length - 1 : current - 1
    requestAnimationFrame(() => links[index]?.focus())
  }
  return <header className="th-header tejes-shared-header">
    <TejesWordmark />
    <div className="language-actions"><LanguageSwitch /><div ref={menu} className="th-menu" onKeyDown={moveFocus} onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
      <button ref={trigger} type="button" className="th-menu-trigger" aria-label={t(open ? 'Close Tejas navigation menu' : 'Open Tejas navigation menu')} aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}><span>{t('Menu')}</span><span className="th-menu-symbol">{open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}</span></button>
      <nav id={id} className="th-menu-panel" aria-label={t(navigationLabel)} hidden={!open} inert={!open}>
        {navigationItems.map(([label, path]) => <NavLink key={label} to={path} end onClick={() => setOpen(false)}><span>{t(label)}</span><ArrowUpRight size={14} aria-hidden="true" /></NavLink>)}
        <SocialLinks links={tejesBrand.socialLinks} showArrow onClick={() => {
          setOpen(false)
          trigger.current?.focus({ preventScroll: true })
        }} />
      </nav>
    </div></div>
  </header>
}
