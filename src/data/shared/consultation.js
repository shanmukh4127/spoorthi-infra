export const consultationTimeZone = 'Asia/Kolkata'
export const defaultConsultation = Object.freeze({ enabled: false, weekdays: [1, 2, 3, 4, 5], start: '10:00', end: '17:00', duration: 30 })

const minutes = time => {
  if (typeof time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) return NaN
  const [hours, mins] = time.split(':').map(Number)
  return hours * 60 + mins
}

export function validConsultation(config) {
  return Boolean(config && typeof config.enabled === 'boolean' && Array.isArray(config.weekdays) &&
    config.weekdays.length && config.weekdays.every(day => Number.isInteger(day) && day >= 0 && day <= 6) &&
    [15, 30, 60, 90, 120].includes(Number(config.duration)) &&
    Number.isFinite(minutes(config.start)) && Number.isFinite(minutes(config.end)) &&
    minutes(config.end) - minutes(config.start) >= Number(config.duration))
}

export function availableConsultations(config, enquiries = [], now = Date.now()) {
  if (!validConsultation(config) || !config.enabled) return []
  const localDay = new Date(now + 330 * 60000).toISOString().slice(0, 10)
  const firstDay = Date.parse(`${localDay}T00:00:00Z`)
  const occupied = new Set(enquiries.filter(item => ['Requested', 'Confirmed'].includes(item.bookingStatus)).map(item => item.bookingSlot))
  const result = []
  for (let day = 0; day < 14; day++) {
    const date = new Date(firstDay + day * 86400000)
    if (!config.weekdays.includes(date.getUTCDay())) continue
    for (let minute = minutes(config.start); minute + Number(config.duration) <= minutes(config.end); minute += Number(config.duration)) {
      const time = `${String(Math.floor(minute / 60)).padStart(2, '0')}:${String(minute % 60).padStart(2, '0')}`
      const slot = `${date.toISOString().slice(0, 10)}T${time}`
      if (Date.parse(`${slot}:00+05:30`) >= now + 3600000 && !occupied.has(slot)) result.push(slot)
    }
  }
  return result
}

export function formatConsultation(slot, locale = 'en-IN') {
  const date = new Date(`${slot}:00+05:30`)
  if (!Number.isFinite(date.getTime())) return ''
  return new Intl.DateTimeFormat(locale, { timeZone: consultationTimeZone, weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', ...(locale === 'te-IN' ? { hourCycle: 'h23' } : {}) }).format(date)
}
