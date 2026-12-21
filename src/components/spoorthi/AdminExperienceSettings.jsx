import { useEffect, useState } from 'react'
import { adminRequest } from '../../data/adminApi.js'

export default function AdminExperienceSettings({ settings, onSave }) {
  const [enabled, setEnabled] = useState(settings.experienceMetricsEnabled === true)
  const [metrics, setMetrics] = useState(null)
  const [message, setMessage] = useState('')
  async function refresh(signal) {
    try {
      const result = await adminRequest('experience', { signal })
      setMetrics(result.metrics)
      setMessage('')
    } catch (error) { if (error.name !== 'AbortError') setMessage('Performance measurements are temporarily unavailable.') }
  }
  useEffect(() => {
    const controller = new AbortController()
    void adminRequest('experience', { signal: controller.signal })
      .then(result => setMetrics(result.metrics))
      .catch(error => { if (error.name !== 'AbortError') setMessage('Performance measurements are temporarily unavailable.') })
    return () => controller.abort()
  }, [])
  return <section className="admin-section admin-feature-settings" aria-labelledby="experience-settings-title">
    <div className="admin-section__head"><div><p className="admin-kicker">Site performance</p><h2 id="experience-settings-title">Web Vitals</h2></div></div>
    <form onSubmit={event => { event.preventDefault(); onSave({ experienceMetricsEnabled: enabled }); setMessage('Performance setting queued for saving.') }}>
      <label><input type="checkbox" checked={enabled} onChange={event => setEnabled(event.target.checked)} /> Collect aggregate performance measurements</label>
      <p>Optional. Records metric values by broad page group without visitor identifiers or full URLs. Aggregates are retained for 30 days.</p>
      <button type="submit" className="admin-primary-button">Save measurement setting</button>
    </form>
    <h3>Last seven days</h3><p>Approximate 75th percentile for initial page loads. Each metric may have a different sample count.</p>
    <button type="button" className="admin-secondary-button" onClick={() => void refresh()}>Refresh measurements</button>
    {metrics?.length ? <div className="admin-metric-table"><table><thead><tr><th scope="col">Page group</th><th scope="col">Metric</th><th scope="col">p75</th><th scope="col">Samples</th></tr></thead><tbody>{metrics.map(item => <tr key={`${item.route}-${item.name}`}><th scope="row">{item.route}</th><td>{item.name}</td><td>{item.p75}{item.name === 'CLS' ? '' : ' ms'}</td><td>{item.samples}</td></tr>)}</tbody></table></div> : metrics && <p>No measurements collected yet.</p>}
    <p role="status">{message}</p>
  </section>
}
