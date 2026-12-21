import { useEffect, useState } from 'react'
import { translateInterface } from '../../data/shared/telugu.js'
import '../../styles/language-switch.css'
import { LanguageContext, useLanguage } from './languageContext.js'
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => { try { return localStorage.getItem('site-language') === 'te' ? 'te' : 'en' } catch { return 'en' } })
  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('site-language', language) } catch { /* Language remains available for this page. */ }
  }, [language])
  const t = text => translateInterface(text, language)
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}
export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage()
  return <button type="button" className="language-switch" lang={language === 'en' ? 'te' : 'en'} aria-label={language === 'en' ? 'Switch to Telugu' : 'Switch to English'} onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}>{language === 'en' ? 'తెలుగు' : 'English'}</button>
}
