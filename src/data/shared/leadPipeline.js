import { consultationTimeZone } from './consultation.js'

export const leadStages = ['New', 'Contacted', 'Site visit', 'Quotation', 'Won', 'Lost']

export function leadStage(enquiry) {
  if (leadStages.includes(enquiry?.leadStage)) return enquiry.leadStage
  return enquiry?.status === 'Replied' || enquiry?.status === 'In review' ? 'Contacted' : 'New'
}

export function leadStageUpdate(stage) {
  if (!leadStages.includes(stage)) return null
  return { leadStage: stage, status: stage === 'New' ? 'New' : ['Won', 'Lost'].includes(stage) ? 'Replied' : 'In review' }
}

export function bookingNotice(previous, next) {
  if (!previous?.id || !previous.bookingSlot || previous.bookingStatus === next?.bookingStatus) return null
  const allowed = previous.bookingStatus === 'Requested' ? ['Confirmed', 'Cancelled'] : previous.bookingStatus === 'Confirmed' ? ['Cancelled'] : []
  if (!allowed.includes(next.bookingStatus) || typeof previous.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(previous.email)) return null
  return { id: `${previous.id}:${next.bookingStatus}`, recipient: previous.email, brand: previous.brand || 'Spoorthy Infra', slot: previous.bookingSlot, status: next.bookingStatus, language: previous.language === 'te' ? 'te' : 'en' }
}

export function pipelineSummary(enquiries, now = Date.now()) {
  const counts = Object.fromEntries(leadStages.map(stage => [stage, 0]))
  for (const enquiry of enquiries) counts[leadStage(enquiry)]++
  const closed = counts.Won + counts.Lost
  const day = 86400000
  const localToday = Math.floor((now + 330 * 60000) / day) * day - 330 * 60000
  const weeks = Array.from({ length: 4 }, (_, index) => {
    const start = localToday - (27 - index * 7) * day
    const end = start + 7 * day
    return { start, count: enquiries.filter(item => { const created = Date.parse(item.createdAt); return created >= start && created < end && created <= now }).length }
  })
  const upcoming = enquiries.filter(item => {
    if (!item.bookingSlot || !['Requested', 'Confirmed'].includes(item.bookingStatus)) return false
    const time = Date.parse(`${item.bookingSlot}:00+05:30`)
    return time >= now
  }).sort((a, b) => a.bookingSlot.localeCompare(b.bookingSlot))
  return { counts, closed, conversion: closed ? Math.round(100 * counts.Won / closed) : null, weeks, upcoming }
}

export function pipelineWeekLabel(start) {
  return new Intl.DateTimeFormat('en-IN', { timeZone: consultationTimeZone, day: 'numeric', month: 'short' }).format(start)
}
