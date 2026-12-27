const logos = {
  spoorthi: { src: '/assets/spoorthi/brand/logo.webp', name: 'Spoorthy Infra', height: 203 },
  tejes: { src: '/assets/tejes/brand/logo.webp', name: 'Tejas Interiors', height: 229 },
}

function BrandIdentity({ brandId, alt, className, loading }) {
  const logo = logos[brandId]
  return <img className={className} src={logo.src} alt={alt ?? logo.name} width="600" height={logo.height} loading={loading} />
}

export default BrandIdentity
