import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../common/languageContext.js'

const keyboardStep = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 }
const clamp = value => Math.max(0, Math.min(100, value))
const mobileQuery = '(max-width: 700px)'

export default function ConstructionComparison({ position, setPosition }) {
  const frame = useRef(null)
  const drag = useRef(null)
  const [vertical, setVertical] = useState(() => typeof window !== 'undefined' && window.matchMedia(mobileQuery).matches)
  const { t } = useLanguage()
  const sliderValue = Math.round(position)

  useEffect(() => {
    const media = window.matchMedia(mobileQuery)
    const updateOrientation = () => {
      setVertical(media.matches)
      drag.current = null
    }
    updateOrientation()
    media.addEventListener('change', updateOrientation)
    return () => media.removeEventListener('change', updateOrientation)
  }, [])

  function readPointer(event) {
    const bounds = frame.current.getBoundingClientRect()
    const offset = vertical ? event.clientY - bounds.top : event.clientX - bounds.left
    const length = vertical ? bounds.height : bounds.width
    return clamp(100 * offset / Math.max(1, length - 1))
  }

  function moveToPointer(event) {
    const current = drag.current
    if (!current) return

    // Keep the rail stationary on grab and map the remaining pointer travel to either edge.
    const pointer = readPointer(event)
    const { pointerStart, sliderStart } = current
    if (pointer < pointerStart) setPosition(sliderStart * pointer / pointerStart)
    else if (pointer > pointerStart) setPosition(100 - (100 - sliderStart) * (100 - pointer) / (100 - pointerStart))
    else setPosition(sliderStart)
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
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={sliderValue}
      aria-valuetext={sliderValue + '% ' + t('During construction') + ', ' + (100 - sliderValue) + '% ' + t('After construction')}
      onKeyDown={onKeyDown}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = {
          pointerStart: readPointer(event),
          sliderStart: position,
        }
      }}
      onPointerMove={event => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) moveToPointer(event)
      }}
      onLostPointerCapture={() => {
        drag.current = null
      }}>
      <span className="construction-comparison__grip" aria-hidden="true"><ChevronLeft size={16} /><ChevronRight size={16} /></span>
    </div>
  </div>
}
