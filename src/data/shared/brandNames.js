export const spoorthyName = 'Spoorthy Infra'
export const tejasName = 'Tejas Interiors'
export const brandNames = [spoorthyName, tejasName]

export function canonicalBrandName(name) {
  if (name === 'Spoorthi Infra') return spoorthyName
  if (name === 'Tejes Interiors') return tejasName
  return name
}

export function withCanonicalBrand(record) {
  const brand = canonicalBrandName(record?.brand)
  return brand === record?.brand ? record : { ...record, brand }
}
