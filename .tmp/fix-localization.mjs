import { parseAst } from 'rolldown/parseAst'
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
const dirs = ['src/pages/gateway', 'src/pages/spoorthi', 'src/pages/tejes', 'src/components/common', 'src/components/content', 'src/components/gateway', 'src/components/layout', 'src/components/spoorthi', 'src/components/tejes', 'src/components/sections', 'src/components/cards', 'src/components/cta']
const extra = new Set(['introduction', 'notice', 'supporting', 'action', 'summary', 'question', 'answer'])
const name = node => node?.type === 'JSXElement' ? node.openingElement.name.name : null
for (const dir of dirs) for (const file of readdirSync(dir)) {
  if (!file.endsWith('.jsx') || /(?:^Admin|ExperienceMetrics|LanguageProvider|LocalizedText)/.test(file)) continue
  const filename = path.join(dir, file)
  const source = readFileSync(filename, 'utf8')
  const ast = parseAst(source, { lang: 'jsx' }, filename)
  const edits = []
  function walk(node, parent) {
    if (!node || typeof node !== 'object') return
    if (name(node) === 'LocalizedText') {
      const child = node.children.find(item => item.type === 'JSXExpressionContainer')
      if (name(parent) === 'Lines' && child) {
        edits.push({ start: node.start, end: node.end, text: source.slice(child.start, child.end) })
        return
      }
      if (child?.expression?.type === 'Literal' && typeof child.expression.value === 'string' && /&(?:amp|quot|lt|gt|apos|nbsp|#\d+);/.test(child.expression.value)) {
        const value = child.expression.value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&apos;/g, "'").replace(/&nbsp;/g, ' ')
        edits.push({ start: child.expression.start, end: child.expression.end, text: JSON.stringify(value) })
      }
    }
    if (node.type === 'JSXExpressionContainer' && parent?.type === 'JSXElement' && !['LocalizedText', 'Lines', 'option', 'textarea'].includes(name(parent)) && !/ProjectDetail|ProjectEntry|FeaturedProjects|ProjectsPage|Testimonials|MobileProjectCards/.test(file)) {
      const expression = node.expression
      const prop = expression?.type === 'MemberExpression' && !expression.computed ? expression.property.name : null
      if (extra.has(prop)) edits.push({ start: node.start, end: node.end, text: '<LocalizedText>' + source.slice(node.start, node.end) + '</LocalizedText>' })
    }
    for (const [key, value] of Object.entries(node)) {
      if (['start', 'end', 'span', 'loc'].includes(key)) continue
      if (Array.isArray(value)) value.forEach(child => walk(child, node))
      else if (value && typeof value === 'object') walk(value, node)
    }
  }
  walk(ast)
  if (!edits.length) continue
  let result = source
  for (const edit of edits.sort((a, b) => b.start - a.start)) result = result.slice(0, edit.start) + edit.text + result.slice(edit.end)
  if (!result.includes('import LocalizedText ')) {
    const relative = path.relative(path.dirname(filename), 'src/components/common/LocalizedText.jsx').replaceAll('\\', '/')
    result = 'import LocalizedText from ' + JSON.stringify(relative.startsWith('.') ? relative : './' + relative) + '\n' + result
  }
  writeFileSync(filename, result)
}
