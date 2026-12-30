import { useMatch } from 'react-router-dom'
import { routePaths } from '../../data/routePaths.js'
import FurnitureCollectionLogo from '../common/FurnitureCollectionLogo.jsx'

const logos = {
  spoorthi: {
    name: 'Spoorthy Infra',
    standard: { src: '/assets/spoorthi/brand/client-logo.webp', width: 720, height: 258 },
    onDark: { src: '/assets/spoorthi/brand/client-logo-dark.webp', width: 720, height: 258 },
  },
  tejes: {
    name: 'Tejas Interiors',
    standard: { src: '/assets/tejes/brand/client-logo.webp', width: 720, height: 299 },
    onDark: { src: '/assets/tejes/brand/client-logo-dark.webp', width: 720, height: 299 },
  },
}

function BrandIdentity({ brandId, alt, className, loading, onDark = false }) {
  const collection = useMatch(routePaths[brandId].furniture)
  if (collection) {
    const logoClassName = [className, 'furniture-layout-logo'].filter(Boolean).join(' ')
    return <FurnitureCollectionLogo className={logoClassName} loading={loading} onDark={onDark} />
  }

  const logo = logos[brandId]
  const image = onDark ? logo.onDark : logo.standard
  return <img className={className} src={image.src} alt={alt ?? logo.name} width={image.width} height={image.height} loading={loading} />
}

export default BrandIdentity
