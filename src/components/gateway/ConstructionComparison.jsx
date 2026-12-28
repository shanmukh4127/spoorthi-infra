import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../common/languageContext.js'

const keyboardStep = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 }
const clamp = value => Math.max(0, Math.min(100, value))
const mobileQuery = '(max-width: 700px)'

export default function ConstructionComparison() {
  const frame = useRef(null)
  const [position, setPosition] = useState(50)
  const [vertical, setVertical] = useState(() => typeof window !== 'undefined' && window.matchMedia(mobileQuery).matches)
  const { t } = useLanguage()

  useEffect(() => {
    const media = window.matchMedia(mobileQuery)
    const updateOrientation = () => setVertical(media.matches)
    updateOrientation()
    media.addEventListener('change', updateOrientation)
    return () => media.removeEventListener('change', updateOrientation)
  }, [])

  function moveToPointer(event) {
    const bounds = frame.current.getBoundingClientRect()
    const fraction = vertical ? (event.clientY - bounds.top) / bounds.height : (event.clientX - bounds.left) / bounds.width
    setPosition(clamp(Math.round(100 * fraction)))
  }

  function onKeyDown(event) {
    if (event.key === 'Home') setPosition(0)
    else if (event.key === 'End') setPosition(100)
    else if (Object.hasOwn(keyboardStep, event.key)) {
      const flipStep = vertical && (event.key === 'ArrowUp' || event.key === 'ArrowDown')
      const step = flipStep ? -keyboardStep[event.key] : keyboardStep[event.key]
      setPosition(value => clamp(value + step))
    } else return
    event.preventDefault()
  }

  return <div className="construction-comparison" ref={frame} style={{ '--split': position + '%' }}>
    <img
      src="/assets/gateway/room-finished-2560.webp"
      srcSet="/assets/gateway/room-finished-1280.webp 1280w, /assets/gateway/room-finished-2560.webp 2560w, /assets/gateway/room-finished-3840.webp 3840w"
      sizes="(max-width: 700px) max(100vw, calc(clamp(270px, 82vw, 430px) * 1.91)), max(100vw, 191svh, 1223px)"
      alt="" width="2560" height="1342" fetchPriority="high" />
    <img className="construction-comparison__during" src="/assets/gateway/room-during.jpg" alt="" width="1730" height="909" fetchPriority="high" />
    <div className="construction-comparison__rail" aria-hidden="true" />
    <div className="construction-comparison__slider" role="slider" tabIndex={0}
      aria-label={t('Compare the room during and after construction')}
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={position}
      aria-valuetext={position + '% ' + t('During construction') + ', ' + (100 - position) + '% ' + t('After construction')}
      onKeyDown={onKeyDown}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        moveToPointer(event)
      }}
      onPointerMove={event => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) moveToPointer(event)
      }}>
      <span className="construction-comparison__grip" aria-hidden="true"><ChevronLeft size={16} /><ChevronRight size={16} /></span>
    </div>
    <div className="construction-comparison__label construction-comparison__during"><span>{t('During construction')}</span></div>
    <div className="construction-comparison__label construction-comparison__after"><span>{t('After construction')}</span></div>
  </div>
}
