import LocalizedText from '../common/LocalizedText.jsx'
import Media from '../common/Media.jsx'

function SpoorthiEditorialMedia({
  media,
  label = 'Architectural study',
  aspect = 'landscape',
  className = '',
}) {
  if (media?.src && media?.alt) {
    return <Media {...media} aspect={media.aspect || aspect} className={['spoorthi-editorial-media', className].filter(Boolean).join(' ')} />
  }

  return (
    <figure className={['spoorthi-editorial-media', `spoorthi-editorial-media--${aspect}`, className].filter(Boolean).join(' ')}>
      <div className="spoorthi-editorial-media__frame" role="img" aria-label={`${label}. Architectural concept illustration.`}>
        <span className="spoorthi-editorial-media__diagram" aria-hidden="true" />
        <span className="spoorthi-editorial-media__label"><LocalizedText>{label}</LocalizedText></span>
      </div>
      <figcaption><LocalizedText>{"Architectural concept study"}</LocalizedText></figcaption>
    </figure>
  )
}

export default SpoorthiEditorialMedia
