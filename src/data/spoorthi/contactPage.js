import { spoorthiServices } from './services.js'
import { contactPlaceholder } from '../shared/contact.js'

export const projectTypes = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'interior', label: 'Interior' },
  { value: 'infrastructure', label: 'Infrastructure' },
]

export const emptyEnquiry = { name: '', email: '', type: '', area: '', message: '' }

export function validateEnquiry(draft) {
  const errors = {}
  if (!draft.name.trim()) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!projectTypes.some(item => item.value === draft.type)) errors.type = 'Please select a project type.'
  if (draft.area.trim() && (!Number.isFinite(Number(draft.area)) || Number(draft.area) < 0.01 || Number(draft.area) > Number.MAX_SAFE_INTEGER)) errors.area = 'Enter an area of at least 0.01 sq.ft, or leave this blank.'
  if (!draft.message.trim()) errors.message = 'Please tell us a little about your project.'
  return errors
}

export function localizeEnquiryContext(context, t) {
  return context.split(' / ').map(part => part.endsWith(' sq.ft') ? `${part.slice(0, -6)} ${t('sq.ft')}` : t(part)).join(' / ')
}

export function createEnquiryBrief(draft, context = '', t = text => text) {
  const type = projectTypes.find(item => item.value === draft.type)?.label || 'To be discussed'
  const area = draft.area.trim()
  return [
    t('SPOORTHY INFRA — PROJECT ENQUIRY'),
    '',
    `${t('Name')}: ${draft.name.trim()}`,
    `${t('Email')}: ${draft.email.trim()}`,
    `${t('Project type')}: ${t(type)}`,
    `${t('Approximate area')}: ${area ? `${area} ${t('sq.ft')}` : t('To be discussed')}`,
    ...(context ? [`${t('Project scope')}: ${localizeEnquiryContext(context, t)}`] : []),
    '',
    t('PROJECT BRIEF'),
    draft.message.trim(),
  ].join('\n')
}

export const contactPage = {
  intro: { eyebrow: 'Contact / Spoorthy Infra', title: 'Great spaces begin with a conversation.', description: 'A new home, a commercial space, or an idea taking shape. Tell us what you are planning and prepare a clear brief for the next step.' },
  disciplines: ['Construction', 'Infrastructure', 'Design'],
  details: contactPlaceholder,
  enquiry: { title: 'Tell us about your next project.', description: 'Start with what you know. The location, approximate size, and the way you want to use the space help bring your idea into focus.', unavailable: 'Send your project details directly to Spoorthy Infra. You can also keep a copy for your records.' },
  projectInformation: { title: 'A few details make a better beginning.', items: [
    { title: 'Your vision', text: 'Tell us what you want to build and how the space should support you.' },
    { title: 'Your starting point', text: 'Share the location, approximate area, and any drawings or references you have.' },
    { title: 'Your priorities', text: 'Mention the support you need, your preferred timeline, and what matters most.' },
  ] },
  services: spoorthiServices,
  closing: { title: 'Give your next space a clear starting point.' },
}
