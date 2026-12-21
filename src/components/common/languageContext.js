import { createContext, useContext } from 'react'

export const LanguageContext = createContext({ language: 'en', t: text => text, setLanguage: () => {} })
export const useLanguage = () => useContext(LanguageContext)
