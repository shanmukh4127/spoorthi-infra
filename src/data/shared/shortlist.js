export const shortlistLimit = 3
export function toggleShortlist(ids, id) {
  if (typeof id !== 'string' || !id) return ids
  if (ids.includes(id)) return ids.filter(item => item !== id)
  return ids.length < shortlistLimit ? [...ids, id] : ids
}

export function readShortlist(value) {
  try {
    const parsed = JSON.parse(value || '[]')
    return Array.isArray(parsed) ? [...new Set(parsed.filter(id => typeof id === 'string' && id))].slice(0, shortlistLimit) : []
  } catch { return [] }
}
