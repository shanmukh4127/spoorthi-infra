import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CirclePlus } from 'lucide-react'
import { adminRequest, uploadAdminImage } from '../../data/adminApi.js'
import { routePaths } from '../../data/routePaths.js'
import { furnitureCategories, furnitureItemDefaults, furnitureLimits } from '../../data/shared/furnitureCollection.js'
import '../../styles/admin-furniture.css'

function FurniturePhotoField({ label, image, uploading, onUpload, onRemove }) {
  return (
    <div className="admin-furniture__photo">
      {image && <img src={image} alt="" width="120" height="80" />}
      <div>
        <label>{uploading ? 'Uploading photo…' : label}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={onUpload} /></label>
        <small>JPG, PNG or WebP up to 8 MB</small>
        {image && <button className="admin-link-button" type="button" onClick={onRemove}>Remove photo</button>}
      </div>
    </div>
  )
}

export default function AdminFurnitureCollection({ csrfToken }) {
  const [collection, setCollection] = useState(null)
  const [pageDraft, setPageDraft] = useState(null)
  const [itemDraft, setItemDraft] = useState(null)
  const [deleteCandidate, setDeleteCandidate] = useState(null)
  const [uploading, setUploading] = useState('')
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const itemNameRef = useRef(null)
  const addButtonRef = useRef(null)
  const busy = saving || Boolean(uploading)
  const editingId = itemDraft?.id

  useEffect(() => {
    const controller = new AbortController()
    adminRequest('furniture', { signal: controller.signal }).then(data => {
      setCollection(data)
      setPageDraft(data.page)
    }).catch(problem => { if (!controller.signal.aborted) setError(problem) })
    return () => controller.abort()
  }, [attempt, csrfToken])

  useEffect(() => { if (editingId) itemNameRef.current?.focus() }, [editingId])

  function reload() {
    setCollection(null)
    setItemDraft(null)
    setDeleteCandidate(null)
    setError(null)
    setAttempt(current => current + 1)
  }

  function changePage(key, value) { setPageDraft(current => ({ ...current, [key]: value })) }
  function changeItem(key, value) { setItemDraft(current => ({ ...current, [key]: value })) }

  async function upload(event, target) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return
    setError(null)
    setNotice('')
    setUploading(target)
    try {
      const image = await uploadAdminImage(file, csrfToken)
      if (target === 'hero') changePage('heroImage', image)
      else changeItem('image', image)
    } catch (problem) {
      setError(problem)
    } finally {
      input.value = ''
      setUploading('')
    }
  }

  async function save({ page = collection.page, items = collection.items, message }) {
    setSaving(true)
    setError(null)
    setNotice('')
    try {
      const data = await adminRequest('furniture', { method: 'PUT', csrfToken, body: { page, items, revision: collection.revision } })
      setCollection(data)
      setNotice(message)
      return data
    } catch (problem) {
      setError(problem)
      return null
    } finally {
      setSaving(false)
    }
  }

  function addItem() {
    const highestOrder = Math.max(0, ...collection.items.map(item => item.order))
    setItemDraft({ ...furnitureItemDefaults, id: crypto.randomUUID(), order: Math.min(9999, highestOrder + 10) })
    setDeleteCandidate(null)
    setError(null)
    setNotice('')
  }

  function closeItem() {
    setItemDraft(null)
    requestAnimationFrame(() => addButtonRef.current?.focus())
  }

  async function saveItem(event) {
    event.preventDefault()
    const knownItem = collection.items.some(item => item.id === itemDraft.id)
    const items = knownItem ? collection.items.map(item => item.id === itemDraft.id ? itemDraft : item) : [...collection.items, itemDraft]
    if (await save({ items, message: itemDraft.published ? 'Piece saved and published on both sites.' : 'Draft saved.' })) closeItem()
  }

  async function savePage(event) {
    event.preventDefault()
    const saved = await save({ page: pageDraft, message: 'Collection page settings saved.' })
    if (saved) setPageDraft(saved.page)
  }

  async function deleteItem() {
    const items = collection.items.filter(item => item.id !== deleteCandidate.id)
    if (await save({ items, message: 'Piece removed from the collection.' })) {
      setDeleteCandidate(null)
      addButtonRef.current?.focus()
    }
  }

  return (
    <section className="admin-section admin-feature-settings admin-furniture" id="admin-furniture" aria-labelledby="admin-furniture-title" aria-busy={saving}>
      <div className="admin-section__head">
        <div><h2 id="admin-furniture-title">Furniture collection</h2><p>Manage the Spoorthy X Tejas page for both sites.</p></div>
        <Link className="admin-secondary-button" to={routePaths.tejes.furniture}>View collection <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </div>
      {notice && <p role="status">{notice}</p>}
      {error && <p className="admin-project-form__error" role="alert">{error.message}</p>}
      {error && (!collection || error.status === 409) && <button type="button" className="admin-secondary-button" onClick={reload}>Reload collection</button>}
      {!collection && !error && <p role="status">Loading the collection…</p>}
      {collection && <>
        <details className="admin-furniture__settings">
          <summary>Page heading and cover photo</summary>
          <form onSubmit={savePage}>
            <fieldset disabled={busy}>
              <legend>Collection page</legend>
              <label>Heading<input required maxLength={furnitureLimits.title} value={pageDraft.title} onChange={event => changePage('title', event.target.value)} /></label>
              <label>Introduction<textarea rows={2} maxLength={furnitureLimits.intro} value={pageDraft.intro} onChange={event => changePage('intro', event.target.value)} /></label>
              <FurniturePhotoField label="Upload cover photo" image={pageDraft.heroImage} uploading={uploading === 'hero'} onUpload={event => upload(event, 'hero')} onRemove={() => changePage('heroImage', '')} />
              <label>Cover photo description<input maxLength={furnitureLimits.heroAlt} value={pageDraft.heroAlt} onChange={event => changePage('heroAlt', event.target.value)} /></label>
              <label><input type="checkbox" checked={pageDraft.showConcepts} onChange={event => changePage('showConcepts', event.target.checked)} /> Use labeled concept imagery for the default cover and empty catalog</label>
              <button className="admin-primary-button" type="submit">Save page settings</button>
            </fieldset>
          </form>
        </details>

        <div className="admin-furniture__toolbar">
          <h3>Furniture pieces</h3>
          <button className="admin-primary-button" type="button" ref={addButtonRef} onClick={addItem} disabled={busy || Boolean(itemDraft)}><CirclePlus size={16} aria-hidden="true" /> Add piece</button>
        </div>

        {itemDraft && <form onSubmit={saveItem}>
          <fieldset disabled={busy}>
            <legend>{collection.items.some(item => item.id === editingId) ? 'Edit piece' : 'New piece'}</legend>
            <div className="admin-feature-fields">
              <label>Name<input ref={itemNameRef} required maxLength={furnitureLimits.name} value={itemDraft.name} onChange={event => changeItem('name', event.target.value)} /></label>
              <label>Category<select value={itemDraft.category} onChange={event => changeItem('category', event.target.value)}>{Object.entries(furnitureCategories).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></label>
            </div>
            <label>Description<textarea rows={3} maxLength={furnitureLimits.description} value={itemDraft.description} onChange={event => changeItem('description', event.target.value)} /></label>
            <div className="admin-feature-fields">
              <label>Material<input maxLength={furnitureLimits.material} value={itemDraft.material} onChange={event => changeItem('material', event.target.value)} /></label>
              <label>Dimensions<input maxLength={furnitureLimits.dimensions} value={itemDraft.dimensions} onChange={event => changeItem('dimensions', event.target.value)} placeholder="e.g. 210 × 90 × 78 cm" /></label>
              <label>Display order<input required type="number" min="0" max="9999" value={itemDraft.order} onChange={event => changeItem('order', event.target.value === '' ? '' : Number(event.target.value))} /><small>Lower numbers appear first.</small></label>
            </div>
            <FurniturePhotoField label="Upload product photo" image={itemDraft.image} uploading={uploading === 'item'} onUpload={event => upload(event, 'item')} onRemove={() => changeItem('image', '')} />
            <label>Product photo description<input maxLength={furnitureLimits.imageAlt} value={itemDraft.imageAlt} onChange={event => changeItem('imageAlt', event.target.value)} /></label>
            <label><input type="checkbox" checked={itemDraft.published} onChange={event => changeItem('published', event.target.checked)} /> Publish on both sites</label>
            <div className="admin-furniture__actions">
              <button className="admin-primary-button" type="submit">{saving ? 'Saving…' : 'Save piece'}</button>
              <button className="admin-secondary-button" type="button" onClick={closeItem}>Cancel</button>
            </div>
          </fieldset>
        </form>}

        {deleteCandidate && <div className="admin-furniture__delete" role="group" aria-label="Confirm removal">
          <p>Remove “{deleteCandidate.name}” from both sites?</p>
          <div className="admin-furniture__actions">
            <button type="button" className="admin-danger-button" onClick={deleteItem} disabled={busy}>Remove piece</button>
            <button type="button" className="admin-secondary-button" onClick={() => setDeleteCandidate(null)} disabled={busy}>Keep piece</button>
          </div>
        </div>}

        {collection.items.length ? <div className="admin-table-wrap"><table className="admin-table admin-furniture__table">
          <thead><tr><th>Piece</th><th>Category</th><th>Status</th><th>Order</th><th>Actions</th></tr></thead>
          <tbody>{[...collection.items].sort((left, right) => left.order - right.order).map(item => <tr key={item.id}>
            <td><div className="admin-project-cell">{item.image && <img src={item.image} alt="" loading="lazy" />}<strong>{item.name}</strong></div></td>
            <td>{furnitureCategories[item.category]}</td><td>{item.published ? 'Published' : 'Draft'}</td><td>{item.order}</td>
            <td><div className="admin-furniture__actions">
              <button type="button" className="admin-link-button" aria-label={`Edit ${item.name}`} disabled={busy || Boolean(itemDraft)} onClick={() => { setItemDraft(item); setDeleteCandidate(null); setError(null); setNotice('') }}>Edit</button>
              <button type="button" className="admin-link-button" aria-label={`Remove ${item.name}`} disabled={busy || Boolean(itemDraft)} onClick={() => { setDeleteCandidate(item); setError(null); setNotice('') }}>Remove</button>
            </div></td>
          </tr>)}</tbody>
        </table></div> : <p>No furniture pieces saved yet.</p>}
      </>}
    </section>
  )
}
