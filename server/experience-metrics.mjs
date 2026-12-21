import { experienceMetrics, experienceRoutes } from '../src/data/shared/experience.js'

export function createExperienceStore(database) {
  database.exec('CREATE TABLE IF NOT EXISTS experience_buckets (day TEXT NOT NULL, route TEXT NOT NULL, metric TEXT NOT NULL, bucket INTEGER NOT NULL, count INTEGER NOT NULL, PRIMARY KEY(day,route,metric,bucket))')
  let lastCleanup = ''
  const dayAt = time => new Date(time).toISOString().slice(0, 10)
  function cleanup(now) {
    const day = dayAt(now)
    if (lastCleanup === day) return
    database.prepare('DELETE FROM experience_buckets WHERE day<?').run(dayAt(now - 29 * 86400000))
    lastCleanup = day
  }
  cleanup(Date.now())
  const timer = setInterval(() => cleanup(Date.now()), 86400000)
  timer.unref()
  return {
    record({ route, name, value } = {}, now = Date.now()) {
      if (!experienceRoutes.includes(route) || !Object.hasOwn(experienceMetrics, name) || !Number.isFinite(value)) return false
      const metric = experienceMetrics[name]
      if (value < 0 || value > metric.max) return false
      const day = dayAt(now)
      cleanup(now)
      const bucket = Math.ceil(value / metric.step)
      database.prepare('INSERT INTO experience_buckets VALUES (?,?,?,?,1) ON CONFLICT(day,route,metric,bucket) DO UPDATE SET count=count+1').run(day, route, name, bucket)
      return true
    },
    summary(now = Date.now()) {
      cleanup(now)
      const rows = database.prepare('SELECT route,metric,bucket,SUM(count) AS count FROM experience_buckets WHERE day>=? GROUP BY route,metric,bucket ORDER BY bucket').all(dayAt(now - 6 * 86400000))
      const groups = new Map()
      for (const row of rows) {
        const key = `${row.route}:${row.metric}`
        if (!groups.has(key)) groups.set(key, { route: row.route, name: row.metric, buckets: [], samples: 0 })
        const group = groups.get(key)
        group.buckets.push(row)
        group.samples += row.count
      }
      return [...groups.values()].map(({ route, name, samples, buckets }) => {
        let total = 0
        const bucket = buckets.find(row => { total += row.count; return total >= Math.ceil(samples * 0.75) })
        return { route, name, samples, p75: Number((bucket.bucket * experienceMetrics[name].step).toFixed(2)) }
      })
    },
    close() { clearInterval(timer) },
  }
}
