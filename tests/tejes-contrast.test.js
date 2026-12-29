import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

function luminance(hex) {
  const rgb = hex.match(/[a-f\d]{2}/gi).map(value => parseInt(value, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (values[0] + .05) / (values[1] + .05)
}

test('the shared brand palettes keep public text, navigation and primary actions readable', async () => {
  const css = await readFile(new URL('../src/styles/brandThemes.css', import.meta.url), 'utf8')
  for (const [brand, paper, nav] of [['spoorthi', '#191719', '#191719'], ['tejes', '#f3e6de', '#f3e6de']]) {
    const rules = [...css.matchAll(/([^{}]+)\{([^{}]+)\}/g)]
      .filter(([, selector]) => selector.includes(`[data-brand='${brand}']`))
      .map(([, , declarations]) => declarations).join('\n')
    const tokens = new Map([...rules.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, key, value]) => [key, value]))
    const token = name => {
      const value = tokens.get(name)
      const alias = value?.match(/^var\(--([\w-]+)\)$/)
      if (alias) return token(alias[1])
      assert.match(value, /^#[a-f\d]{6}$/i, name)
      return value
    }
    assert.equal(token('brand-bg-primary'), paper)
    assert.equal(token('brand-nav-bg'), nav)
    for (const surface of ['bg-primary', 'surface', 'bg-secondary']) {
      for (const text of ['text-primary', 'text-secondary', 'accent']) {
        assert.ok(contrast(token(`brand-${text}`), token(`brand-${surface}`)) >= 4.5, `${brand}: ${text} on ${surface}`)
      }
    }
    assert.ok(contrast(token('brand-nav-ink'), nav) >= 4.5)
    assert.ok(contrast(token('brand-text-on-accent'), token('brand-action')) >= 4.5)
    if (brand === 'tejes') {
      for (const surface of ['tejes-burgundy', 'tejes-wine', 'tejes-ink']) {
        assert.ok(contrast(token('tejes-ivory'), token(surface)) >= 4.5)
        assert.ok(contrast(token('tejes-gold'), token(surface)) >= 4.5)
      }
    }
  }
})
