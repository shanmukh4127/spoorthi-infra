export async function adminRequest(path, { method = 'GET', body, csrfToken, signal } = {}) {
  const response = await fetch(`/api/admin/${path}`, {
    method, signal, credentials: 'same-origin',
    headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  let data
  try { data = await response.json() } catch { throw new Error('The admin server is unavailable. Start the configured backend and try again.') }
  if (!response.ok) throw Object.assign(new Error(data.error || 'The workspace could not be updated.'), { status: response.status, localDevelopment: data.localDevelopment === true })
  return data
}

export async function uploadAdminImage(file, csrfToken) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) {
    throw new Error('Choose a PNG, JPEG or WebP image up to 8 MB.')
  }
  const bytes = new Uint8Array(await file.arrayBuffer())
  let binary = ''
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000))
  }
  const result = await adminRequest('upload', { method: 'POST', csrfToken, body: { filename: file.name, mime: file.type, data: btoa(binary) } })
  return result.path
}
