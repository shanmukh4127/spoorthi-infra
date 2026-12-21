import { publicTestimonials } from '../../data/shared/testimonials.js'
import './testimonials.css'
import { useLanguage } from './languageContext.js'

export default function ClientTestimonials({ testimonials = [], brand }) {
  const { t } = useLanguage()
  const reviews = publicTestimonials({ testimonials }, brand)
  if (!reviews.length) return null
  return <section className="client-testimonials" aria-labelledby={`reviews-${brand.replaceAll(' ', '-')}`}>
    <p>{t('Client voices')}</p><h2 id={`reviews-${brand.replaceAll(' ', '-')}`}>{t('What clients say.')}</h2>
    <div>{reviews.map((review, index) => <figure key={`${review.author}-${index}`}><blockquote>{review.quote}</blockquote><figcaption>{review.author}</figcaption></figure>)}</div>
  </section>
}
