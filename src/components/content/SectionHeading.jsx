import { useLanguage } from '../common/languageContext.js'

function SectionHeading({ eyebrow, title, description, as: Heading = 'h2', align = 'left', className = '' }) {
  const { t } = useLanguage()
  const headingClass = Heading === 'h1' ? 'type-h1' : 'type-h2'
  return (
    <header className={['section-heading', `section-heading--${align}`, className].filter(Boolean).join(' ')}>
      {eyebrow && <p className="type-label section-heading__eyebrow">{t(eyebrow)}</p>}
      <Heading className={`${headingClass} section-heading__title`}>{t(title)}</Heading>
      {description && <p className="type-body-large section-heading__description">{t(description)}</p>}
    </header>
  )
}

export default SectionHeading
