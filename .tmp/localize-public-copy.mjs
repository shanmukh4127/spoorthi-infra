import { parseAst } from 'rolldown/parseAst'
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { translateInterface } from '../src/data/shared/telugu.js'

const root = process.cwd()
const dirs = ['src/pages/gateway', 'src/pages/spoorthi', 'src/pages/tejes', 'src/components/common', 'src/components/content', 'src/components/gateway', 'src/components/layout', 'src/components/spoorthi', 'src/components/tejes', 'src/components/sections', 'src/components/cards', 'src/components/cta']
const skip = /(?:^Admin|ExperienceMetrics|LanguageProvider|PageErrorBoundary|ProjectShortlist|ClientTestimonials|ProjectScrollStory)/
const tags = new Set(['option', 'textarea', 'script', 'style', 'title', 'svg', 'text', 'tspan'])
const properties = new Set(['title', 'description', 'label', 'text', 'question', 'answer', 'subtitle', 'eyebrow', 'heading', 'summary', 'detail', 'intro'])
const report = new Map()
function addReport(value, filename) {
  const key = value.trim()
  if (!/[a-zA-Z]{3}/.test(key) || /^(?:[./]|https?:|[a-z]+-\w+$)/.test(key) || translateInterface(key, 'te') !== key) return
  if (!report.has(key)) report.set(key, [])
  report.get(key).push(filename)
}
const apply = process.argv.includes('--apply')
let changed = 0
function clean(value) {
  const lines = value.replace(/\r/g, '').split('\n')
  return lines.map((line, index) => {
    let text = line.replace(/\t/g, ' ')
    if (index !== 0) text = text.replace(/^ +/, '')
    if (index !== lines.length - 1) text = text.replace(/ +$/, '')
    return text
  }).filter(Boolean).join(' ')
}
for (const dir of dirs) for (const file of readdirSync(dir)) {
  if (!file.endsWith('.jsx') || skip.test(file)) continue
  const filename = path.join(dir, file)
  const source = readFileSync(filename, 'utf8')
  const ast = parseAst(source, { lang: 'jsx' }, filename)
  const edits = []
  function walk(node, parent, blocked = false) {
    if (!node || typeof node !== 'object') return
    if (node.type === 'JSXElement') {
      const name = node.openingElement.name
      blocked ||= name.type === 'JSXIdentifier' && tags.has(name.name)
    }
    if (!blocked && node.type === 'JSXText') {
      const value = clean(node.value)
      if (/[a-zA-Z]{3}/.test(value)) {
        addReport(value, filename)
        edits.push({ start: node.start, end: node.end, text: `<LocalizedText>{${JSON.stringify(value)}}</LocalizedText>` })
      }
    }
    if (node.type === 'Property' && properties.has(node.key?.name || node.key?.value) && node.value?.type === 'Literal' && typeof node.value.value === 'string') addReport(node.value.value, filename)
    if (node.type === 'ArrayExpression' && node.elements.length && node.elements.every(item => item?.type === 'Literal' && typeof item.value === 'string')) node.elements.forEach(item => addReport(item.value, filename))
    if (!blocked && node.type === 'JSXExpressionContainer' && parent?.type === 'JSXElement') {
      const expression = node.expression
      const prop = expression?.type === 'MemberExpression' && !expression.computed ? expression.property.name : expression?.type === 'Identifier' ? expression.name : null
      if (properties.has(prop) && !/ProjectDetail|ProjectEntry|FeaturedProjects|ProjectsPage|Testimonials/.test(file)) edits.push({ start: node.start, end: node.end, text: `<LocalizedText>${source.slice(node.start, node.end)}</LocalizedText>` })
      else if (expression?.type === 'Literal' && typeof expression.value === 'string' && /[a-zA-Z]{3}/.test(expression.value)) {
        addReport(expression.value, filename)
        edits.push({ start: node.start, end: node.end, text: `<LocalizedText>${source.slice(node.start, node.end)}</LocalizedText>` })
      }
    }
    for (const [key, value] of Object.entries(node)) {
      if (['start', 'end', 'span', 'loc'].includes(key)) continue
      if (Array.isArray(value)) value.forEach(child => walk(child, node, blocked))
      else if (value && typeof value === 'object') walk(value, node, blocked)
    }
  }
  walk(ast, null)
  if (edits.length && apply) {
    let result = source
    for (const edit of edits.sort((a, b) => b.start - a.start)) result = result.slice(0, edit.start) + edit.text + result.slice(edit.end)
    const relative = path.relative(path.dirname(filename), path.join(root, 'src/components/common/LocalizedText.jsx')).replaceAll('\\', '/')
    result = `import LocalizedText from '${relative.startsWith('.') ? relative : `./${relative}`}'\n${result}`
    writeFileSync(filename, result)
    changed++
  }
}
if (!apply) for (const dir of ['src/data/spoorthi', 'src/data/tejes']) for (const file of readdirSync(dir)) {
  if (!file.endsWith('.js') || /(?:Archive|assets|Assets|publicProject|projects\.js)/.test(file)) continue
  const filename = path.join(dir, file)
  const ast = parseAst(readFileSync(filename, 'utf8'), { lang: 'js' }, filename)
  function collect(node) {
    if (!node || typeof node !== 'object') return
    if (node.type === 'Property' && properties.has(node.key?.name || node.key?.value) && node.value?.type === 'Literal' && typeof node.value.value === 'string') addReport(node.value.value, filename)
    if (node.type === 'ArrayExpression' && node.elements.length && node.elements.every(item => item?.type === 'Literal' && typeof item.value === 'string')) node.elements.forEach(item => addReport(item.value, filename))
    for (const value of Object.values(node)) if (Array.isArray(value)) value.forEach(collect); else if (value && typeof value === 'object') collect(value)
  }
  collect(ast)
}
if (!apply) writeFileSync('.tmp/public-copy-report.txt', [...report].sort(([a], [b]) => a.localeCompare(b)).map(([key, files]) => `${key}\t${[...new Set(files)].join(', ')}`).join('\n'))
console.log(apply ? `Updated ${changed} files` : `${report.size} distinct literal strings`)
