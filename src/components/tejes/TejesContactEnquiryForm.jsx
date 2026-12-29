import LocalizedText from '../common/LocalizedText.jsx'
import { useRef, useState } from 'react'
import { ArrowRight, Download, LockKeyhole } from 'lucide-react'
import FormField from '../common/FormField.jsx'
import { useLanguage } from '../common/languageContext.js'
import { contactMethods, contactServices, createContactEnquiryPayload, emptyContactEnquiry, formatContactEnquiry, projectTypes, propertyTypes, validateContactEnquiry } from '../../data/tejes/contactPage.js'
import { enquiryProblem } from '../../data/shared/enquiryFeedback.js'

export default function TejesContactEnquiryForm({ furnitureInterest = '' }) {
  const { t } = useLanguage()
  const [draft, setDraft] = useState(() => ({ ...emptyContactEnquiry, services: [], ...(furnitureInterest ? { projectType: 'Furniture enquiry', message: `${t('I’d like to enquire about')} ${t(furnitureInterest)}.` } : {}) }))
  const [errors, setErrors] = useState({})
  const [prepared, setPrepared] = useState(null)
  const [status, setStatus] = useState('')
  const [failed, setFailed] = useState(false)
  const feedbackRef = useRef(null)
  const submission = useRef(null)
  const pending = useRef(false)
  const [sending, setSending] = useState(false)
  function updateValue(key, value) {
    setDraft(current => ({ ...current, [key]: value }))
    setErrors(current => ({ ...current, [key]: '', ...(key === 'contactMethod' ? { phone: '' } : {}) }))
    setPrepared(null)
    setStatus('')
    submission.current = null
  }
  const update = key => event => updateValue(key, event.target.value)
  async function submit(event) {
    event.preventDefault()
    if (pending.current) return
    const nextErrors = validateContactEnquiry(draft)
    setErrors(nextErrors)
    setFailed(false)
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError)?.focus()
      setStatus('Please check the highlighted fields.')
      return
    }
    const payload = createContactEnquiryPayload(draft)
    setPrepared(payload)
    submission.current ||= crypto.randomUUID()
    pending.current = true
    setSending(true)
    setStatus('Sending your enquiry…')
    try {
      const context = [furnitureInterest && `Furniture: ${furnitureInterest}`, `Project: ${payload.projectType}`, payload.propertyType && `Property: ${payload.propertyType}`, payload.location && `Location: ${payload.location}`, payload.phone && `Phone: ${payload.phone}`, `Contact: ${payload.contactMethod}`, payload.services.length && `Services: ${payload.services.join(', ')}`].filter(Boolean).join(' / ').slice(0, 500)
      const response = await fetch('/api/public/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: payload.name, email: payload.email, type: 'interior', area: '', message: payload.message, context, brand: 'Tejas Interiors', submissionId: submission.current }), signal: AbortSignal.timeout(20000) })
      const result = await response.json()
      if (!response.ok || !result.ok) throw response
      setStatus('Your enquiry was received by Tejas Interiors. Download a copy for your records.')
    } catch (error) {
      setStatus(enquiryProblem(error, 'Your enquiry could not be sent. Please try again.'))
      setFailed(true)
    } finally {
      pending.current = false
      setSending(false)
      requestAnimationFrame(() => feedbackRef.current?.focus())
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([formatContactEnquiry(prepared, t)], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'tejes-enquiry-draft.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return <form id="contact-enquiry" className="tc-form" noValidate onSubmit={submit} aria-labelledby="contact-form-title" aria-describedby="contact-submission-note">
    <p className="tc-label">{t('Get in touch')}</p>
    <h2 id="contact-form-title">{t('Tell us about your project')}</h2>
    <p className="tc-form-intro"><LocalizedText>{"A new space, a fresh perspective, or an idea taking shape. Tell us what you have in mind."}</LocalizedText></p>
    <div className="tc-form-fields">
      <FormField id="tc-name" name="name" label="Full name" required autoComplete="name" placeholder="Your name" maxLength={120} value={draft.name} onChange={update('name')} error={errors.name} />
      <FormField id="tc-phone" name="phone" label="Phone number" type="tel" autoComplete="tel" inputMode="tel" placeholder="Mobile or +country code" maxLength={30} required={draft.contactMethod !== 'Email'} value={draft.phone} onChange={update('phone')} error={errors.phone} />
      <FormField id="tc-email" name="email" label="Email address" type="email" required autoComplete="email" placeholder="you@example.com" maxLength={254} value={draft.email} onChange={update('email')} error={errors.email} />
      <FormField id="tc-project" name="projectType" label="Project type" as="select" required value={draft.projectType} onChange={update('projectType')} error={errors.projectType}><option value="">Select project type</option>{projectTypes.map(type => <option key={type} value={type}>{t(type)}</option>)}</FormField>
      <FormField id="tc-property" name="propertyType" label="Property type" as="select" value={draft.propertyType} onChange={update('propertyType')} error={errors.propertyType}><option value="">Select property type</option>{propertyTypes.map(type => <option key={type}>{type}</option>)}</FormField>
      <FormField id="tc-location" name="location" label="Approximate location" autoComplete="address-level2" placeholder="City or locality" maxLength={160} value={draft.location} onChange={update('location')} />
      <fieldset className="tc-services"><legend>{t('Services interested in')} <span>{t('(optional)')}</span></legend><div>{contactServices.map(service => <label key={service}><input type="checkbox" name="services" value={service} checked={draft.services.includes(service)} onChange={event => updateValue('services', event.target.checked ? [...draft.services, service] : draft.services.filter(item => item !== service))} /><span>{t(service)}</span></label>)}</div></fieldset>
      <FormField id="tc-method" name="contactMethod" className="tc-full-width" label="Preferred contact method" as="select" value={draft.contactMethod} onChange={update('contactMethod')} error={errors.contactMethod}>{contactMethods.map(method => <option key={method}>{method}</option>)}</FormField>
      <FormField id="tc-message" name="message" className="tc-full-width" label="Tell us about your project" as="textarea" required rows={4} placeholder="Your space, ideas, priorities and what you would like to change…" maxLength={3000} value={draft.message} onChange={update('message')} error={errors.message} />
    </div>
    <p id="contact-submission-note" className="tc-submission-note">{t('Send your project details to the Tejas Interiors team.')}</p>
    <button className="tc-button tc-submit" type="submit" disabled={sending}>{t(sending ? 'Sending…' : 'Send enquiry')} <ArrowRight size={15} aria-hidden="true" /></button>
    <p className="tc-privacy"><LockKeyhole size={12} aria-hidden="true" /> {t('Your details are sent when you submit the form.')}</p>
    {status && <div className={`tc-feedback${prepared ? ' is-prepared' : ''}`} ref={feedbackRef} tabIndex={-1} role="status"><p>{t(status)}{failed && ` ${t('Your details are still here.')}`}</p>{prepared && <button type="button" className="tc-download" onClick={download}><Download size={15} aria-hidden="true" /> {t('Download enquiry')}</button>}</div>}
  </form>
}
