const logos = {
  spoorthi: {
    name: 'Spoorthy Infra',
    standard: { src: '/assets/spoorthi/brand/logo.webp', width: 600, height: 203 },
    onDark: { src: '/assets/spoorthi/brand/logo-dark.svg', width: 2090, height: 706 },
  },
  tejes: {
    name: 'Tejas Interiors',
    standard: { src: '/assets/tejes/brand/logo.webp', width: 600, height: 229 },
    onDark: { src: '/assets/tejes/brand/wordmark-dark.svg', width: 599, height: 230 },
  },
}

function BrandIdentity({ brandId, alt, className, loading, onDark = false }) {
  const logo = logos[brandId]
  const image = onDark ? logo.onDark : logo.standard
  return <img className={className} src={image.src} alt={alt ?? logo.name} width={image.width} height={image.height} loading={loading} />
}

export default BrandIdentity
