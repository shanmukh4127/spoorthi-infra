import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import FurnitureCollectionLogo from '../../components/common/FurnitureCollectionLogo.jsx'
import SectionBackdrop from '../../components/common/SectionBackdrop.jsx'
import { useLanguage } from '../../components/common/languageContext.js'
import { routePaths } from '../../data/routePaths.js'
import { defaultFurniturePage, furnitureCategories, furnitureConceptHero, furnitureConcepts } from '../../data/shared/furnitureCollection.js'
import { sectionPhotos } from '../../data/shared/sectionPhotos.js'
import '../../styles/furniture-collection.css'

const filters = [['all', 'All pieces'], ...Object.entries(furnitureCategories)]
const heroSizes = '(max-width: 760px) 100vw, 59vw'

function enquiryLink(interest) {
  return { pathname: routePaths.tejes.contact, search: `?${new URLSearchParams({ furniture: interest })}`, hash: '#contact-enquiry' }
}

function FurnitureCard({ item }) {
  const { t } = useLanguage()
  const category = furnitureCategories[item.category]
  const interest = item.concept ? category : item.name
  return (
    <article className="furniture-card">
      <figure className="furniture-card__photo">
        <img src={item.image} alt={t(item.imageAlt || item.name)} width="720" height="480" loading="lazy" decoding="async" />
        {item.concept && <figcaption>{t('Concept image')}</figcaption>}
      </figure>
      <div className="furniture-card__body">
        <p className="furniture-kicker">{t(category)}</p>
        <h3>{t(item.name)}</h3>
        {item.description && <p className="furniture-card__description">{t(item.description)}</p>}
        {(item.material || item.dimensions) && <dl className="furniture-card__details">
          {item.material && <div><dt>{t('Material')}</dt><dd>{item.material}</dd></div>}
          {item.dimensions && <div><dt>{t('Dimensions')}</dt><dd>{item.dimensions}</dd></div>}
        </dl>}
        <Link className="furniture-card__link" to={enquiryLink(interest)} aria-label={`${t('Enquire about')} ${t(interest)}`}>
          {t('Enquire')} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export default function FurnitureCollectionPage() {
  const { t } = useLanguage()
  const [collection, setCollection] = useState(null)
  const [filter, setFilter] = useState('all')
  const [loadError, setLoadError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/public/furniture', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Collection unavailable')
        return response.json()
      })
      .then(setCollection)
      .catch(() => { if (!controller.signal.aborted) setLoadError(true) })
    return () => controller.abort()
  }, [attempt])

  const page = collection?.page || defaultFurniturePage
  const loading = !collection && !loadError
  const conceptHero = collection && page.showConcepts && !page.heroImage
  const heroImage = page.heroImage || (conceptHero ? furnitureConceptHero.image : '')
  const heroSrcSet = conceptHero ? `${furnitureConceptHero.mobileImage} 720w, ${heroImage} 1440w` : undefined
  const heroAlt = conceptHero ? furnitureConceptHero.alt : page.heroAlt
  const showHeroPhoto = loading || Boolean(heroImage)
  const showConcepts = collection && page.showConcepts && collection.items.length === 0
  const items = showConcepts ? furnitureConcepts : (collection?.items || [])
  const visibleItems = filter === 'all' ? items : items.filter(item => item.category === filter)

  return (
    <div className="furniture-page">
      <section className={`furniture-hero${showHeroPhoto ? '' : ' furniture-hero--text'}`} aria-labelledby="furniture-title">
        <div className="furniture-hero__copy">
          <FurnitureCollectionLogo className="furniture-hero__collection-logo" />
          <h1 id="furniture-title">{t(page.title)}</h1>
          {page.intro && <p className="furniture-hero__intro">{t(page.intro)}</p>}
          <a className="furniture-button" href="#furniture-pieces">{t('Browse the collection')} <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        {showHeroPhoto && <figure className="furniture-hero__photo">
          {heroImage && <img src={heroImage} srcSet={heroSrcSet} sizes={heroSizes} alt={t(heroAlt)} width="1440" height="960" fetchPriority="high" />}
          {conceptHero && <figcaption>{t('Concept image')}</figcaption>}
        </figure>}
      </section>

      <section className="furniture-gallery" id="furniture-pieces" aria-labelledby="furniture-gallery-title" tabIndex={-1}>
        <h2 id="furniture-gallery-title">{t('Explore the collection')}</h2>
        <div className="furniture-filters" role="group" aria-label={t('Filter by furniture category')}>
          {filters.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{t(label)}</button>
          ))}
        </div>
        {loadError && <div className="furniture-gallery__status" role="status">
          <p>{t('The collection is temporarily unavailable.')}</p>
          <button className="furniture-button" type="button" onClick={() => { setLoadError(false); setAttempt(value => value + 1) }}>{t('Try again')}</button>
        </div>}
        {loading && <p className="furniture-gallery__status" role="status">{t('Loading the collection…')}</p>}
        {collection && <p className="furniture-gallery__status" role="status">
          {visibleItems.length ? `${visibleItems.length} ${t(visibleItems.length === 1 ? 'piece' : 'pieces')}` : t(filter === 'all' ? 'No pieces have been published yet.' : 'No pieces are available in this category yet.')}
          {showConcepts && visibleItems.length > 0 && ` · ${t('Illustrative pieces')}`}
        </p>}
        <div className="furniture-grid">
          {visibleItems.map(item => <FurnitureCard key={item.id} item={item} />)}
        </div>
      </section>

      <section className="furniture-enquiry" aria-labelledby="furniture-enquiry-title">
        <div>
          <h2 id="furniture-enquiry-title">{t('Find the right piece for your room.')}</h2>
          <p>{t('Ask about finishes, dimensions, pricing or availability.')}</p>
        </div>
        <Link className="furniture-button" to={enquiryLink('the furniture collection')}>{t('Send an enquiry')} <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <SectionBackdrop image={heroImage ? { src: heroImage, srcSet: heroSrcSet, sizes: heroSizes } : sectionPhotos.interiors} />
      </section>
    </div>
  )
}
