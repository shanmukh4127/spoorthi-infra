import { createServer } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { writeFileSync } from 'node:fs'
import { translateInterface } from '../src/data/shared/telugu.js'

const server = await createServer({ configFile: false, plugins: [react()], server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
const pages = ['spoorthi/SpoorthiHomePage', 'spoorthi/CivilConstructionPage', 'spoorthi/Design3DPage', 'spoorthi/VrPage', 'spoorthi/ProjectsPage', 'spoorthi/ContactPage', 'tejes/TejesHomePage', 'tejes/InteriorDesignPage', 'tejes/Design3DPage', 'tejes/VrPage', 'tejes/ProjectsPage', 'tejes/ContactPage']
const missing = new Map()
try {
  const { LanguageContext } = await server.ssrLoadModule('/src/components/common/languageContext.js')
  const value = { language: 'te', setLanguage() {}, t: text => translateInterface(text, 'te') }
  for (const page of pages) {
    try {
      const { default: Page } = await server.ssrLoadModule('/src/pages/' + page + '.jsx')
      const html = renderToStaticMarkup(h(LanguageContext.Provider, { value }, h(MemoryRouter, null, h(Page))))
      for (const match of html.matchAll(/>([^<>]+)</g)) {
        const text = match[1].trim()
        if (/[a-zA-Z]{4}/.test(text) && !/[\u0c00-\u0c7f]/.test(text) && !/^(?:&|©|\d)/.test(text)) {
          if (!missing.has(text)) missing.set(text, [])
          missing.get(text).push(page)
        }
      }
    } catch (error) { console.log(page, error.message) }
  }
} finally { await server.close() }
writeFileSync('.tmp/telugu-render-gaps.txt', [...missing].map(([text, pages]) => text + '\t' + [...new Set(pages)].join(', ')).join('\n'))
console.log(missing.size + ' distinct English text fragments')
