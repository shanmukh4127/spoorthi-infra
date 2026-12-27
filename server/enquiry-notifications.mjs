import { canonicalBrandName } from '../src/data/shared/brandNames.js'

// Notifications contain a reference and brand only. The full brief stays in the inbox.
export function createEnquiryNotifications(database, config = {}, origin) {
  database.exec('CREATE TABLE IF NOT EXISTS enquiry_notifications (id TEXT PRIMARY KEY, brand TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, next_attempt INTEGER NOT NULL DEFAULT 0, delivered INTEGER NOT NULL DEFAULT 0)')
  const configured = Boolean(config.from && config.to && (config.apiKey || config.deliver))
  let running = null
  let stopped = false
  async function deliver(row) {
    const brand = canonicalBrandName(row.brand)
    const message = { from: config.from, to: [config.to], subject: `New ${brand} enquiry`, text: `A new enquiry has been received for ${brand}.\nReference: ${row.id}\nOpen the workspace: ${origin}/admin` }
    if (config.deliver) return config.deliver(message)
    const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${config.apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify(message), signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error('Notification delivery failed')
  }
  async function flush() {
    if (!configured || stopped || running) return running
    running = (async () => {
      const rows = database.prepare('SELECT * FROM enquiry_notifications WHERE delivered=0 AND attempts<5 AND next_attempt<=? ORDER BY next_attempt LIMIT 20').all(Date.now())
      for (const row of rows) {
        if (stopped) break
        try {
          await deliver(row)
          database.prepare('UPDATE enquiry_notifications SET delivered=1 WHERE id=?').run(row.id)
        } catch {
          database.prepare('UPDATE enquiry_notifications SET attempts=attempts+1, next_attempt=? WHERE id=?').run(Date.now() + 300000, row.id)
          console.warn(JSON.stringify({ event: 'enquiry_notification_failed', attempts: row.attempts + 1, time: new Date().toISOString() }))
        }
      }
    })().finally(() => { running = null })
    return running
  }
  const timer = configured ? setInterval(() => { void flush().catch(() => {}) }, 60000) : null
  timer?.unref()
  return {
    enqueue(id, brand) {
      if (!configured) return
      database.prepare('INSERT OR IGNORE INTO enquiry_notifications (id,brand) VALUES (?,?)').run(id, brand)
      void flush().catch(() => {})
    },
    async close() { stopped = true; if (timer) clearInterval(timer); await running },
  }
}

export function notificationConfig(environment = process.env) {
  return { apiKey: environment.RESEND_API_KEY, from: environment.ENQUIRY_NOTIFICATION_FROM, to: environment.ENQUIRY_NOTIFICATION_TO }
}
