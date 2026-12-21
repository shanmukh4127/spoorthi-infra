import { useLanguage } from './languageContext.js'

export default function LocalizedText({ children }) {
  const { t } = useLanguage()
  return t(children)
}
