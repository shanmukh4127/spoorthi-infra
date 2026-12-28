import { useEffect, useRef, useState } from 'react'
import { formatConsultation } from '../../data/shared/consultation.js'
import { projectTypes } from '../../data/spoorthi/contactPage.js'
import { enquiryProblem } from '../../data/shared/enquiryFeedback.js'
import FormField from './FormField.jsx'
import { useLanguage } from './languageContext.js'
import './consultation.css'

export default function ConsultationRequest({ brand }) {
  const { t, language } = useLanguage()
  const [slots, setSlots] = useState(null)
  const [draft, setDraft] = useState({ name: '', email: '', type: brand === 'Tejas Interiors' ? 'interior' : '', slot: '', note: '' })
  const [status, setStatus] = useState('')
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const submission = useRef(null)
  const pending = useRef(false)
  function refresh() {
    return fetch('/api/public/consultations').then(response => response.ok ? response.json() : Promise.reject()).then(data => setSlots(Array.isArray(data.slots) ? data.slots : [])).catch(() => setSlots([]))
  }
  useEffect(() => { void refresh() }, [])
  const update = key => event => {
    setDraft(previous => ({ ...previous, [key]: event.target.value }))
    setErrors(previous => ({ ...previous, [key]: '' }))
    submission.current = null
    setStatus('')
  }
  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const form = event.currentTarget
    const nextErrors = {}
    if (draft.name.trim().length < 2) nextErrors.name = 'Enter your full name (at least 2 characters).'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) nextErrors.email = 'Please enter a valid email address.'
    if (!draft.type) nextErrors.type = 'Please select a project type.'
    if (!slots?.includes(draft.slot)) nextErrors.slot = 'Select an available time.'
    setErrors(nextErrors)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      requestAnimationFrame(() => form.elements.namedItem(firstError)?.focus())
      return
    }
    pending.current = true
    setSending(true)
    submission.current ||= crypto.randomUUID()
    try {
      const response = await fetch('/api/public/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: draft.name.trim(), email: draft.email.trim(), type: draft.type, area: '', message: `Consultation request. ${draft.note.trim()}`.trim(), context: `Consultation: ${formatConsultation(draft.slot)} IST`, brand, bookingSlot: draft.slot, language, submissionId: submission.current }), signal: AbortSignal.timeout(20000) })
      const result = await response.json()
      if (!response.ok || !result.ok) throw response
      setDraft(previous => ({ ...previous, slot: '', note: '' }))
      submission.current = null
      setStatus('Your consultation request was received. The team will confirm the time with you.')
      await refresh()
    } catch (error) {
      setStatus(enquiryProblem(error, 'Could not request this time. Please try again.'))
      await refresh()
    } finally { pending.current = false; setSending(false) }
  }
  if (!slots?.length && !status) return null
  return <section className="consultation-request" aria-labelledby="consultation-title">
    <p className="consultation-kicker">{t('Consultation')}</p><h2 id="consultation-title">{t('Request a time to talk.')}</h2>
    <p>{t('Choose an available time in India Standard Time. The team will confirm your request.')}</p>
    <form noValidate onSubmit={submit}>
      <FormField id="consult-name" name="name" label="Your name" autoComplete="name" required maxLength={120} value={draft.name} onChange={update('name')} error={errors.name} />
      <FormField id="consult-email" name="email" label="Email address" type="email" autoComplete="email" required maxLength={254} value={draft.email} onChange={update('email')} error={errors.email} />
      {brand !== 'Tejas Interiors' && <FormField id="consult-type" name="type" label="Project type" as="select" required value={draft.type} onChange={update('type')} error={errors.type}><option value="">Select project type</option>{projectTypes.map(type => <option key={type.value} value={type.value}>{type.label}</option>)}</FormField>}
      <FormField id="consult-slot" name="slot" label="Available time (IST)" as="select" required value={slots?.includes(draft.slot) ? draft.slot : ''} onChange={update('slot')} error={errors.slot}><option value="">Select a time</option>{slots?.map(slot => <option key={slot} value={slot}>{formatConsultation(slot, language === 'te' ? 'te-IN' : 'en-IN')}</option>)}</FormField>
      <FormField id="consult-note" name="note" label="What would you like to discuss?" as="textarea" rows={3} maxLength={1000} value={draft.note} onChange={update('note')} />
      <button type="submit" disabled={sending || !slots?.length}>{t(sending ? 'Requesting…' : 'Request consultation')}</button>
      <p role="status" aria-live="polite">{t(status)}</p>
    </form>
  </section>
}
