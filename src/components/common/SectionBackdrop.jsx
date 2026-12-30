import '../../styles/section-backdrop.css'

export default function SectionBackdrop({ image }) {
  const { src, srcSet, sizes, focalPoint } = typeof image === 'string' ? { src: image } : image ?? {}
  if (!src) return null

  return <span className="section-backdrop" aria-hidden="true">
    <img key={src} src={src} srcSet={srcSet} sizes={sizes} alt="" loading="lazy" decoding="async" fetchPriority="low"
      style={focalPoint ? { objectPosition: focalPoint } : undefined}
      onError={({ currentTarget }) => { currentTarget.hidden = true }} />
  </span>
}
