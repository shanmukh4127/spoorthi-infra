import { useState } from 'react'
import { pricingConfig } from '../../data/spoorthi/estimator.js'
import { publicPricing } from '../../data/shared/publicPricing.js'

export default function AdminPricingSettings({ settings, onSave }) {
  const [rates, setRates] = useState(() => settings.pricingRates || {})
  const [approved, setApproved] = useState(settings.pricingApproved === true)
  const [message, setMessage] = useState('')
  function change(type, scope, field, value) {
    setRates(previous => ({ ...previous, [type]: { ...previous[type], [scope]: { base: { ...previous[type]?.[scope]?.base, [field]: value === '' ? '' : Number(value) } } } }))
    setApproved(false)
    setMessage('')
  }
  function save(event) {
    event.preventDefault()
    for (const scopes of Object.values(rates)) for (const item of Object.values(scopes)) {
      const { min, max } = item.base || {}
      if ((min !== '' && min != null) || (max !== '' && max != null)) {
        if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || max < min || max > 1000000) { setMessage('Each rate needs a positive minimum and a maximum at least as large.'); return }
      }
    }
    if (approved && !publicPricing({ pricingApproved: true, pricingRates: rates })) { setMessage('Enter at least one valid rate before approving.'); return }
    onSave({ pricingRates: rates, pricingApproved: approved })
    setMessage('Pricing settings queued for saving.')
  }
  return <form className="admin-section admin-feature-settings" onSubmit={save}>
    <div className="admin-section__head"><div><p className="admin-kicker">Spoorthy Infra</p><h2>Approved planning rates</h2></div></div>
    <p>Enter approved indicative rates in INR per sq.ft. Leave unknown combinations empty.</p>
    {pricingConfig.projectTypes.map(type => <fieldset key={type.value}><legend>{type.label}</legend>{pricingConfig.scopes.map(scope => <div className="admin-feature-fields" key={scope.value}>
      <span>{scope.label}</span>{['min', 'max'].map(field => <label key={field}>{field === 'min' ? 'Minimum' : 'Maximum'}<input type="number" min="0.01" max="1000000" step="any" value={rates[type.value]?.[scope.value]?.base?.[field] ?? ''} onChange={event => change(type.value, scope.value, field, event.target.value)} /></label>)}
    </div>)}</fieldset>)}
    <label><input type="checkbox" checked={approved} onChange={event => setApproved(event.target.checked)} /> Rates are approved for public display</label>
    <button type="submit" className="admin-primary-button">Save planning rates</button><p role="status">{message}</p>
  </form>
}
