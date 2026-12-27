import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Bookmark, X } from 'lucide-react'
import { readShortlist, shortlistLimit, toggleShortlist } from '../../data/shared/shortlist.js'
import '../../styles/project-shortlist.css'
import { useLanguage } from './languageContext.js'

const Context = createContext(null)

function getSavedProjects(ids, projects) {
  return ids.map(id => projects.find(project => project.id === id)).filter(Boolean)
}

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
  return <button type="button" className="shortlist-button" aria-pressed={saved} disabled={full} title={full ? t('Remove a saved project to add another') : undefined} onClick={() => context.toggle(id)}><Bookmark size={16} aria-hidden="true" />{t(saved ? 'Saved to shortlist' : 'Save to shortlist')}</button>
}

export function ShortlistPrompt({ projects, collectionPath }) {
  const context = useContext(Context)
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const ids = context?.ids ?? []
  const count = getSavedProjects(ids, projects).length
  const canCompare = count >= 2
  const hasUnavailable = ids.length > count

  // Keep the live region present before the first save.
  return <div className={ids.length ? 'shortlist-prompt' : undefined}>
    <div className="shortlist-prompt__status" role="status" aria-atomic="true">
      {ids.length > 0 && <><strong>{t(`${count} of ${shortlistLimit} saved`)}</strong>{count === 1 && !hasUnavailable && <span>{t('Save one more to compare.')}</span>}</>}
    </div>
    {(canCompare || hasUnavailable) && <Link to={collectionPath} replace={pathname.replace(/\/$/, '') === collectionPath} state={{ shortlistAction: canCompare ? 'compare' : 'review' }} className="shortlist-prompt__action">
      {t(canCompare ? `Compare ${count} projects` : 'Review saved projects')}<ArrowRight size={15} aria-hidden="true" />
    </Link>}
  </div>
}

export function ShortlistPanel({ projects, detailPath }) {
  const context = useContext(Context)
  const { t } = useLanguage()
  const { key, state } = useLocation()
  const [choice, setChoice] = useState(null)
  const appliedRequest = useRef(null)
  const heading = useRef(null)
  const comparison = useRef(null)
  const selected = getSavedProjects(context?.ids ?? [], projects)
  const canCompare = selected.length >= 2
  const action = state?.shortlistAction
  const comparing = canCompare && (choice?.key === key ? choice.open : action === 'compare')

  useLayoutEffect(() => {
    if (!action || appliedRequest.current === key) return
    const target = action === 'compare' && canCompare ? comparison.current : heading.current
    if (!target) return
    appliedRequest.current = key
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [action, canCompare, key])

  if (!context) return null
  const unavailable = context.ids.filter(id => !selected.some(project => project.id === id))
  const fields = [['Category', 'category'], ['Location', 'location'], ['Area (sq.ft)', 'area'], ['Scope', 'serviceNeeded']]
  return <section className="shortlist-panel" aria-labelledby="shortlist-title">
    <div className="shortlist-panel__head"><div><p>{t('Project shortlist')}</p><h2 id="shortlist-title" ref={heading} tabIndex={-1}>{t('Saved projects')}</h2></div><span>{t(`${selected.length} of ${shortlistLimit} saved`)}</span></div>
    {!selected.length ? <p>{t('Save up to three projects to compare their details here.')}</p> : <>
      <ul>{selected.map(project => <li key={project.id}><Link to={detailPath(project.id)}>{project.title}</Link><button type="button" aria-label={`Remove ${project.title} from shortlist`} onClick={() => context.toggle(project.id)}><X size={16} aria-hidden="true" /></button></li>)}</ul>
      {canCompare && <button type="button" className="shortlist-button" aria-expanded={comparing} onClick={() => setChoice({ key, open: !comparing })}>{t(comparing ? 'Hide comparison' : 'Compare saved projects')}</button>}
      {comparing && <div className="shortlist-table-wrap" ref={comparison} tabIndex={0} role="region" aria-labelledby="shortlist-comparison-title"><table><caption id="shortlist-comparison-title">{t('Project comparison')}</caption><thead><tr><th scope="col">{t('Details')}</th>{selected.map(project => <th scope="col" key={project.id}>{project.title}</th>)}</tr></thead><tbody>{fields.map(([label, key]) => <tr key={key}><th scope="row">{t(label)}</th>{selected.map(project => <td key={project.id}>{project[key] || t('Not provided')}</td>)}</tr>)}</tbody></table></div>}
    </>}
    {unavailable.map(id => <button type="button" className="shortlist-button" key={id} onClick={() => context.toggle(id)}>{t('Remove unavailable saved project')}</button>)}
  </section>
}
