import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../common/languageContext.js'

const keyboardStep = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 }
const endpointHighlights = { 0: 'tejes', 100: 'spoorthi' }
const clamp = value => Math.max(0, Math.min(100, value))
const mobileQuery = '(max-width: 700px)'

export default function ConstructionComparison({ onDragProgress }) {
  const frame = useRef(null)
  const drag = useRef(null)
  const [position, setPosition] = useState(50)
  const [dragHighlight, setDragHighlight] = useState(null)
  const [vertical, setVertical] = useState(() => typeof window !== 'undefined' && window.matchMedia(mobileQuery).matches)
  const { t } = useLanguage()
  const sliderValue = Math.round(position)
  const endpointHighlight = vertical ? undefined : endpointHighlights[position]

  useEffect(() => {
    const media = window.matchMedia(mobileQuery)
    const updateOrientation = () => {
      setVertical(media.matches)
      drag.current = null
      setDragHighlight(null)
      onDragProgress(0)
    }
    updateOrientation()
    media.addEventListener('change', updateOrientation)
    return () => media.removeEventListener('change', updateOrientation)
  }, [onDragProgress])

  function moveToPointer(event, moving = false) {
    const bounds = frame.current.getBoundingClientRect()
    if (vertical) {
      setPosition(Math.round(clamp(100 * (event.clientY - bounds.top) / bounds.height)))
      return
    }

    const pointer = clamp(100 * (event.clientX - bounds.left) / (bounds.width - 1))
    const current = drag.current
    if (!moving || !current) {
      drag.current = { pointerStart: pointer, sliderStart: position, start: position, previous: position, highlight: null }
      return
    }

    // Keep the rail stationary on grab and map the remaining pointer travel to either edge.
    const { pointerStart, sliderStart } = current
    let nextPosition = sliderStart
    if (pointer < pointerStart) nextPosition = sliderStart * pointer / pointerStart
    if (pointer > pointerStart) nextPosition = 100 - (100 - sliderStart) * (100 - pointer) / (100 - pointerStart)
    if (nextPosition === current.previous) return
    setPosition(nextPosition)

    const highlight = nextPosition < current.previous ? 'tejes' : 'spoorthi'
    if (highlight !== current.highlight) {
      current.start = current.previous
      current.highlight = highlight
      setDragHighlight(highlight)
    }
    current.previous = nextPosition
    const distanceToEdge = highlight === 'tejes' ? current.start : 100 - current.start
    onDragProgress(Math.abs(nextPosition - current.start) / distanceToEdge)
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

  return <div className="construction-comparison" ref={frame} style={{ '--split': position + '%' }}
    data-highlight={endpointHighlight ?? dragHighlight} data-endpoint={endpointHighlight}>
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
        moveToPointer(event)
      }}
      onPointerMove={event => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) moveToPointer(event, true)
      }}
      onLostPointerCapture={() => {
        drag.current = null
        setDragHighlight(null)
        onDragProgress(0)
      }}>
      <span className="construction-comparison__grip" aria-hidden="true"><ChevronLeft size={16} /><ChevronRight size={16} /></span>
    </div>
  </div>
}
