import { formatConsultation } from '../src/data/shared/consultation.js'
import { canonicalBrandName } from '../src/data/shared/brandNames.js'

export function createBookingNotifications(database, config = {}) {
  database.exec('CREATE TABLE IF NOT EXISTS booking_notifications (id TEXT PRIMARY KEY, recipient TEXT, brand TEXT NOT NULL, slot TEXT NOT NULL, status TEXT NOT NULL, language TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, next_attempt INTEGER NOT NULL DEFAULT 0, delivered INTEGER NOT NULL DEFAULT 0)')
  const configured = Boolean(config.from && (config.apiKey || config.deliver))
  let running = null
  let stopped = false
  async function deliver(row) {
    const time = formatConsultation(row.slot, row.language === 'te' ? 'te-IN' : 'en-IN')
    const confirmed = row.status === 'Confirmed'
    const brand = canonicalBrandName(row.brand)
    const subject = row.language === 'te' ? `${brand} — ${confirmed ? 'సంప్రదింపు నిర్ధారణ' : 'సంప్రదింపు రద్దు'}` : `${brand} — Consultation ${confirmed ? 'confirmed' : 'cancelled'}`
    const text = row.language === 'te' ? `మీ సంప్రదింపు ${confirmed ? 'నిర్ధారించబడింది' : 'రద్దు చేయబడింది'}.\n${time} IST\n${brand}` : `Your consultation has been ${confirmed ? 'confirmed' : 'cancelled'}.\n${time} IST\n${brand}`
    const message = { from: config.from, to: [row.recipient], subject, text }
    if (config.deliver) return config.deliver(message)
    const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${config.apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify(message), signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error('Booking notification delivery failed')
  }
  function flush() {
    if (!configured || stopped || running) return running || Promise.resolve()
    running = (async () => {
      const rows = database.prepare('SELECT * FROM booking_notifications WHERE delivered=0 AND attempts<5 AND next_attempt<=? ORDER BY next_attempt LIMIT 20').all(Date.now())
      for (const row of rows) {
        if (stopped) break
        try {
          await deliver(row)
          database.prepare('UPDATE booking_notifications SET delivered=1, recipient=NULL WHERE id=?').run(row.id)
        } catch {
          database.prepare('UPDATE booking_notifications SET attempts=attempts+1, next_attempt=? WHERE id=?').run(Date.now() + 300000, row.id)
          console.warn(JSON.stringify({ event: 'booking_notification_failed', attempts: row.attempts + 1, time: new Date().toISOString() }))
        }
      }
    })().finally(() => { running = null })
    return running
  }
  const timer = configured ? setInterval(() => { void flush().catch(() => {}) }, 60000) : null
  timer?.unref()
  if (configured) void flush().catch(() => {})
  return {
    enqueue(notice) {
      if (!configured || !notice) return
      database.prepare('INSERT OR IGNORE INTO booking_notifications (id,recipient,brand,slot,status,language) VALUES (?,?,?,?,?,?)').run(notice.id, notice.recipient, notice.brand, notice.slot, notice.status, notice.language)
    },
    flush,
    summary() {
      const row = database.prepare('SELECT COUNT(CASE WHEN delivered=1 THEN 1 END) AS delivered, COUNT(CASE WHEN delivered=0 AND attempts<5 THEN 1 END) AS pending, COUNT(CASE WHEN delivered=0 AND attempts>=5 THEN 1 END) AS failed FROM booking_notifications').get()
      return { configured, ...row }
    },
    async close() { stopped = true; if (timer) clearInterval(timer); await running },
  }
}
