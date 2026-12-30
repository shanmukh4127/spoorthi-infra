import { furnitureCollectionLabel } from '../../data/shared/furnitureCollection.js'
import { useLanguage } from './languageContext.js'

export default function FurnitureCollectionLogo({ className, loading, onDark = true }) {
  const { t } = useLanguage()
  const file = onDark ? 'spoorthy-x-tejas-dark.svg' : 'spoorthy-x-tejas.svg'
  return <img className={className} src={`/assets/furniture/${file}`} alt={t(furnitureCollectionLabel)} width="1552" height="300" loading={loading} />
}
