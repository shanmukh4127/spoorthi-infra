import { createContext, useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, X } from 'lucide-react'
import { readShortlist, shortlistLimit, toggleShortlist } from '../../data/shared/shortlist.js'
import '../../styles/project-shortlist.css'
import { useLanguage } from './languageContext.js'

const Context = createContext(null)

export function ShortlistProvider({ brand, children }) {
  const storageKey = `project-shortlist-v1-${brand}`
  const [ids, setIds] = useState(() => { try { return readShortlist(localStorage.getItem(storageKey)) } catch { return [] } })
  useEffect(() => {
    const sync = event => { if (event.key === storageKey) setIds(readShortlist(event.newValue)) }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [storageKey])
  function toggle(id) {
    setIds(previous => {
      const next = toggleShortlist(previous, id)
      try { localStorage.setItem(storageKey, JSON.stringify(next)) } catch { /* The current page still retains the selection. */ }
      return next
    })
  }
  return <Context.Provider value={{ ids, toggle }}>{children}</Context.Provider>
}

export function ShortlistButton({ id }) {
  const context = useContext(Context)
  const { t } = useLanguage()
  if (!context || !id) return null
  const saved = context.ids.includes(id)
  const full = !saved && context.ids.length >= shortlistLimit
  return <button type="button" className="shortlist-button" aria-pressed={saved} disabled={full} title={full ? 'Remove a saved project to add another' : undefined} onClick={() => context.toggle(id)}><Bookmark size={16} aria-hidden="true" />{t(saved ? 'Saved to shortlist' : 'Save to shortlist')}</button>
}

export function ShortlistPanel({ projects, detailPath }) {
  const context = useContext(Context)
  const { t } = useLanguage()
  const [comparing, setComparing] = useState(false)
  if (!context) return null
  const selected = context.ids.map(id => projects.find(project => project.id === id)).filter(Boolean)
  const unavailable = context.ids.filter(id => !projects.some(project => project.id === id))
  const fields = [['Category', 'category'], ['Location', 'location'], ['Area (sq.ft)', 'area'], ['Scope', 'serviceNeeded']]
  return <section className="shortlist-panel" aria-labelledby="shortlist-title">
    <div className="shortlist-panel__head"><div><p>{t('Project shortlist')}</p><h2 id="shortlist-title">{t('Saved projects')}</h2></div><span role="status">{selected.length} of {shortlistLimit} saved</span></div>
    {!selected.length ? <p>{t('Save up to three projects to compare their details here.')}</p> : <>
      <ul>{selected.map(project => <li key={project.id}><Link to={detailPath(project.id)}>{project.title}</Link><button type="button" aria-label={`Remove ${project.title} from shortlist`} onClick={() => context.toggle(project.id)}><X size={16} aria-hidden="true" /></button></li>)}</ul>
      <button type="button" className="shortlist-button" aria-expanded={comparing} onClick={() => setComparing(value => !value)}>{t(comparing ? 'Hide comparison' : 'Compare saved projects')}</button>
      {comparing && <div className="shortlist-table-wrap"><table><caption>{t('Project comparison')}</caption><thead><tr><th scope="col">{t('Details')}</th>{selected.map(project => <th scope="col" key={project.id}>{project.title}</th>)}</tr></thead><tbody>{fields.map(([label, key]) => <tr key={key}><th scope="row">{t(label)}</th>{selected.map(project => <td key={project.id}>{project[key] || t('Not provided')}</td>)}</tr>)}</tbody></table></div>}
    </>}
    {unavailable.map(id => <button type="button" className="shortlist-button" key={id} onClick={() => context.toggle(id)}>{t('Remove unavailable saved project')}</button>)}
  </section>
}
