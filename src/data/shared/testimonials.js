export function publicTestimonials(settings, brand) {
  const records = Array.isArray(settings?.testimonials) ? settings.testimonials : []
  return records.filter(item => item && item.brand === brand && item.approved === true &&
    typeof item.author === 'string' && item.author.trim() && typeof item.quote === 'string' && item.quote.trim())
}
