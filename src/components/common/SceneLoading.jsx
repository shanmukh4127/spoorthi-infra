import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import BrandIdentity from '../layout/BrandIdentity.jsx'
import '../../styles/scene-loading.css'

export default function SceneLoading({ brand, onContinue }) {
  const isSpoorthi = brand === 'spoorthi'
  const name = isSpoorthi ? 'Spoorthy Infra' : 'Tejas Interiors'
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const escape = event => { if (event.key === 'Escape') onContinue() }
    document.addEventListener('keydown', escape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', escape)
    }
  }, [onContinue])
  if (typeof document === 'undefined') return null
  return createPortal(<div className="scene-loading" role="status" aria-label={`Loading ${name} animation. Press Escape to continue without animation.`}>
    <div className="scene-loading__logo" aria-hidden="true">
      <BrandIdentity brandId={brand} alt="" />
      <span className="scene-loading__sweep" />
    </div>
  </div>, document.body)
}
