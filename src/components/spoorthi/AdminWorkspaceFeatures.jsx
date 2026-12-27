import { useState } from 'react'
import { defaultConsultation, validConsultation } from '../../data/shared/consultation.js'

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const brands = ['Spoorthy Infra', 'Tejas Interiors']

export default function AdminWorkspaceFeatures({ settings, onSave }) {
  const [consultation, setConsultation] = useState(() => ({ ...defaultConsultation, ...settings.consultation }))
  const [testimonials, setTestimonials] = useState(() => Array.isArray(settings.testimonials) ? settings.testimonials.map(item => ({ ...item })) : [])
  const [message, setMessage] = useState('')
  const change = (key, value) => { setConsultation(previous => ({ ...previous, [key]: value })); setMessage('') }
  function editReview(index, key, value) {
    setTestimonials(previous => previous.map((item, i) => i === index ? { ...item, [key]: value } : item))
    setMessage('')
  }
  function save(event) {
    event.preventDefault()
    if (!validConsultation(consultation)) { setMessage('Choose valid days, hours and a duration that fits the schedule.'); return }
    if (testimonials.some(item => item.approved && (!brands.includes(item.brand) || !item.author?.trim() || !item.quote?.trim()))) { setMessage('Approved reviews need a brand, author and genuine quote.'); return }
    onSave({ consultation, testimonials })
    setMessage('Changes queued for saving to the workspace.')
  }
  return <form className="admin-section admin-feature-settings" onSubmit={save}>
    <div className="admin-section__head"><div><p className="admin-kicker">Public features</p><h2>Consultations and reviews</h2></div></div>
    <fieldset><legend>Consultation availability</legend>
      <label><input type="checkbox" checked={consultation.enabled} onChange={event => change('enabled', event.target.checked)} /> Accept consultation requests</label>
      <p>Shared schedule for both brands. All times are India Standard Time. Requests reserve a slot until confirmed or cancelled in the inbox.</p>
      <div className="admin-feature-days">{days.map((day, index) => <label key={day}><input type="checkbox" checked={consultation.weekdays.includes(index)} onChange={event => change('weekdays', event.target.checked ? [...consultation.weekdays, index] : consultation.weekdays.filter(value => value !== index))} /> {day}</label>)}</div>
      <div className="admin-feature-fields"><label>Start<input type="time" value={consultation.start} onChange={event => change('start', event.target.value)} /></label><label>End<input type="time" value={consultation.end} onChange={event => change('end', event.target.value)} /></label><label>Minutes<select value={consultation.duration} onChange={event => change('duration', Number(event.target.value))}>{[15, 30, 60, 90, 120].map(value => <option key={value} value={value}>{value}</option>)}</select></label></div>
    </fieldset>
    <fieldset><legend>Client testimonials</legend><p>Add only genuine reviews. Approve a review after obtaining permission to publish its text and author name.</p>
      {testimonials.map((item, index) => <div className="admin-review-row" key={index}>
        <div className="admin-feature-fields"><label>Brand<select value={item.brand} onChange={event => editReview(index, 'brand', event.target.value)}>{brands.map(brand => <option key={brand}>{brand}</option>)}</select></label><label>Author<input maxLength={120} value={item.author} onChange={event => editReview(index, 'author', event.target.value)} /></label></div>
        <label>Review<textarea rows={3} maxLength={1000} value={item.quote} onChange={event => editReview(index, 'quote', event.target.value)} /></label>
        <label><input type="checkbox" checked={item.approved} onChange={event => editReview(index, 'approved', event.target.checked)} /> Genuine review and permission to publish confirmed</label>
        <button type="button" className="admin-secondary-button" onClick={() => setTestimonials(previous => previous.filter((_, i) => i !== index))}>Remove review</button>
      </div>)}
      <button type="button" className="admin-secondary-button" onClick={() => setTestimonials(previous => [...previous, { brand: brands[0], author: '', quote: '', approved: false }])}>Add review draft</button>
    </fieldset>
    <button type="submit" className="admin-primary-button">Save public features</button><p role="status">{message}</p>
  </form>
}
