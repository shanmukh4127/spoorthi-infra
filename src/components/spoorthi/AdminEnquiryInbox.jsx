import { useRef, useState } from 'react'
import { Search, Trash2 } from 'lucide-react'
import { formatConsultation } from '../../data/shared/consultation.js'
import { leadStage, leadStages } from '../../data/shared/leadPipeline.js'

function LeadDetails({ enquiry, onSave }) {
  const [draft, setDraft] = useState(() => ({ owner: enquiry.owner || '', followUp: enquiry.followUp || '', notes: enquiry.notes || '', bookingStatus: enquiry.bookingStatus || '' }))
  const [message, setMessage] = useState('')
  const bookingStatuses = enquiry.bookingStatus === 'Cancelled' ? ['Cancelled'] : ['Requested', 'Confirmed', 'Cancelled']
  const update = key => event => { setDraft(previous => ({ ...previous, [key]: event.target.value })); setMessage('') }
  function save(event) {
    event.preventDefault()
    onSave({ ...draft, owner: draft.owner.trim(), notes: draft.notes.trim() })
    setMessage('Follow-up details queued for saving.')
  }
  return <details><summary>Manage follow-up</summary><form className="admin-lead-form" onSubmit={save}>
    {enquiry.bookingSlot && <p>Consultation · {formatConsultation(enquiry.bookingSlot)} IST</p>}
    {enquiry.bookingSlot && <label>Consultation status<select value={draft.bookingStatus} onChange={update('bookingStatus')}>{bookingStatuses.map(value => <option key={value}>{value}</option>)}</select></label>}
    <label>Assigned to<input value={draft.owner} onChange={update('owner')} maxLength={120} placeholder="Team member" /></label>
    <label>Follow-up date<input type="date" value={draft.followUp} onChange={update('followUp')} /></label>
    <label>Internal notes<textarea rows={3} value={draft.notes} onChange={update('notes')} maxLength={3000} /></label>
    <button type="submit" className="admin-secondary-button">Save follow-up</button><span role="status">{message}</span>
  </form></details>
}

export default function AdminEnquiryInbox({ enquiries, onStageChange, onDelete, onUpdate }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [brand, setBrand] = useState('all')
  const [candidate, setCandidate] = useState(null)
  const confirmation = useRef(null)
  const term = query.trim().toLowerCase()
  const visible = enquiries.filter(item => (status === 'all' || leadStage(item) === status) && (brand === 'all' || (item.brand || 'Spoorthy Infra') === brand) && [item.name, item.email, item.subject].some(value => value?.toLowerCase().includes(term)))
  const identity = item => item.id || item.name
  return <section className="admin-section admin-section--compact" id="admin-enquiries" aria-labelledby="admin-enquiries-title">
    <div className="admin-section__head"><div><p className="admin-kicker">Enquiry inbox</p><h2 id="admin-enquiries-title">Enquiries</h2></div><span className="admin-inbox-count" role="status">{visible.length} of {enquiries.length}</span></div>
    <div className="admin-toolbar admin-inbox-toolbar">
      <label className="admin-search"><Search size={16} aria-hidden="true" /><span className="sr-only">Search enquiries</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Name, email or subject" /></label>
      <label className="admin-filter"><span className="sr-only">Filter enquiries by pipeline stage</span><select value={status} onChange={event => setStatus(event.target.value)}><option value="all">All stages</option>{leadStages.map(value => <option key={value}>{value}</option>)}</select></label>
      <label className="admin-filter"><span className="sr-only">Filter enquiries by brand</span><select value={brand} onChange={event => setBrand(event.target.value)}><option value="all">All brands</option>{['Spoorthy Infra', 'Tejas Interiors'].map(value => <option key={value}>{value}</option>)}</select></label>
    </div>
    <div className="admin-enquiry-list">{visible.map(enquiry => <article className="admin-enquiry" key={identity(enquiry)}>
      <span className="admin-enquiry__avatar">{enquiry.initials}</span>
      <div><strong>{enquiry.name}</strong><span>{enquiry.subject}</span><small>{enquiry.brand || 'Spoorthy Infra'} · {enquiry.date}</small>
        {enquiry.followUp && <small>Follow-up: {enquiry.followUp}</small>}
        {enquiry.email && <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a>}
        {enquiry.message && <details><summary>View enquiry</summary><p style={{ whiteSpace: 'pre-wrap' }}>{enquiry.message}</p>{enquiry.area && <p>Area: {enquiry.area} sq.ft</p>}{enquiry.context && <p>Project scope: {enquiry.context}</p>}</details>}
        <LeadDetails key={`${identity(enquiry)}-${enquiry.owner || ''}-${enquiry.followUp || ''}-${enquiry.bookingStatus || ''}`} enquiry={enquiry} onSave={changes => onUpdate(identity(enquiry), changes)} />
      </div>
      <div className="admin-inbox-actions"><select className="admin-stage-select" value={leadStage(enquiry)} onChange={event => onStageChange(identity(enquiry), event.target.value)} aria-label={`Pipeline stage for ${enquiry.name}`}>{leadStages.map(value => <option key={value}>{value}</option>)}</select>
        <button type="button" className="admin-more admin-more--danger" aria-label={`Delete enquiry from ${enquiry.name}`} onClick={() => { setCandidate(enquiry); confirmation.current.showModal() }}><Trash2 size={16} aria-hidden="true" /></button></div>
    </article>)}</div>
    {!visible.length && <p className="admin-empty">{enquiries.length ? 'No enquiries match your search or status filter.' : 'No enquiries yet. New submissions will appear here.'}</p>}
    <dialog ref={confirmation} className="admin-confirm-dialog admin-enquiry-confirm" aria-labelledby="delete-enquiry-title" aria-describedby="delete-enquiry-description" onClose={() => setCandidate(null)}>
      <p className="admin-kicker">Remove enquiry</p><h2 id="delete-enquiry-title">Delete this enquiry?</h2>
      <p id="delete-enquiry-description">The enquiry from <strong>{candidate?.name}</strong> will be permanently removed from the shared inbox. This cannot be undone.</p>
      <div><button type="button" className="admin-secondary-button" autoFocus onClick={() => confirmation.current.close()}>Cancel</button><button type="button" className="admin-danger-button" onClick={() => { if (candidate) onDelete(identity(candidate)); confirmation.current.close() }}>Delete enquiry</button></div>
    </dialog>
  </section>
}
