import { useEffect, useState } from 'react'
import '../../styles/language-switch.css'
import { LanguageContext, useLanguage } from './languageContext.js'
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => { try { return localStorage.getItem('site-language') === 'te' ? 'te' : 'en' } catch { return 'en' } })
  const [translate, setTranslate] = useState(null)
  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('site-language', language) } catch { /* Language remains available for this page. */ }
  }, [language])
  useEffect(() => {
    if (language !== 'te' || translate) return
    let active = true
    import('../../data/shared/telugu.js').then(module => { if (active) setTranslate(() => module.translateInterface) }).catch(() => {})
    return () => { active = false }
  }, [language, translate])
  const t = text => language === 'te' && translate ? translate(text, language) : text
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}
export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage()
  return <button type="button" className="language-switch" lang={language === 'en' ? 'te' : 'en'} aria-label={language === 'en' ? 'Switch to Telugu' : 'Switch to English'} onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}>{language === 'en' ? 'తెలుగు' : 'English'}</button>
}
