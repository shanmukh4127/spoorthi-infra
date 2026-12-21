import { useEffect, useState } from 'react'
import { adminRequest } from '../../data/adminApi.js'
import { formatConsultation } from '../../data/shared/consultation.js'
import { leadStages, pipelineSummary, pipelineWeekLabel } from '../../data/shared/leadPipeline.js'

export default function AdminPipelineOverview({ enquiries, onReview }) {
  const { counts, conversion, closed, weeks, upcoming } = pipelineSummary(enquiries)
  const [delivery, setDelivery] = useState(null)
  const [message, setMessage] = useState('')
  function refresh(signal) {
    return adminRequest('booking-delivery', { signal }).then(data => { setDelivery(data); setMessage('') }).catch(error => {
      if (error.name !== 'AbortError') setMessage('Booking delivery status is temporarily unavailable.')
    })
  }
  useEffect(() => {
    const controller = new AbortController()
    void refresh(controller.signal)
    return () => controller.abort()
  }, [])
  const maxWeek = Math.max(1, ...weeks.map(week => week.count))
  const maxStage = Math.max(1, ...Object.values(counts))
  return <section className="admin-section admin-pipeline" aria-labelledby="pipeline-title">
    <div className="admin-section__head"><div><p className="admin-kicker">Business overview</p><h2 id="pipeline-title">Lead pipeline</h2></div><button type="button" className="admin-secondary-button" onClick={onReview}>Review enquiries</button></div>
    <div className="admin-pipeline-grid">
      <div><h3>Enquiries by week</h3><p>Last four 7-day periods in IST</p><ul className="admin-chart-list">{weeks.map(week => <li key={week.start}><span>From {pipelineWeekLabel(week.start)}</span><span className="admin-chart-track" aria-hidden="true"><i style={{ width: `${week.count / maxWeek * 100}%` }} /></span><strong>{week.count}</strong></li>)}</ul></div>
      <div><h3>Pipeline stages</h3><p>All enquiries · {conversion === null ? 'No closed leads' : `${conversion}% won of ${closed} closed`}</p><ul className="admin-chart-list">{leadStages.map(stage => <li key={stage}><span>{stage}</span><span className="admin-chart-track" aria-hidden="true"><i style={{ width: `${counts[stage] / maxStage * 100}%` }} /></span><strong>{counts[stage]}</strong></li>)}</ul></div>
      <div><h3>Upcoming consultations</h3>{upcoming.length ? <ul className="admin-upcoming-list">{upcoming.slice(0, 5).map(item => <li key={item.id || item.name}><strong>{item.name}</strong><span>{formatConsultation(item.bookingSlot)} IST · {item.bookingStatus}</span></li>)}</ul> : <p>No upcoming requests or confirmations.</p>}{upcoming.length > 5 && <p>Showing 5 of {upcoming.length}.</p>}</div>
      <div><h3>Booking email delivery</h3>{delivery && <p>{delivery.configured ? `${delivery.delivered} delivered · ${delivery.pending} pending · ${delivery.failed} failed` : 'Email delivery is not configured.'}</p>}<button type="button" className="admin-secondary-button" onClick={() => void refresh()}>Refresh delivery status</button><p role="status">{message}</p></div>
    </div>
  </section>
}
