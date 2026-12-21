import { pricingConfig } from '../spoorthi/estimator.js'

export function publicPricing(settings) {
  if (settings?.pricingApproved !== true || !settings.pricingRates) return null
  const rates = {}
  for (const type of pricingConfig.projectTypes) {
    for (const scope of pricingConfig.scopes) {
      const rate = settings.pricingRates[type.value]?.[scope.value]?.base
      if (!rate || !Number.isFinite(rate.min) || !Number.isFinite(rate.max) || rate.min <= 0 || rate.max < rate.min || rate.max > 1000000) continue
      rates[type.value] ||= {}
      rates[type.value][scope.value] = { base: { min: rate.min, max: rate.max } }
    }
  }
  return Object.keys(rates).length ? rates : null
}
