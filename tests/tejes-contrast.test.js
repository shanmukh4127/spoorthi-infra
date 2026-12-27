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
  for (const [brand, paper, nav] of [['spoorthi', '#f5f2e8', '#20372b'], ['tejes', '#f7f0e6', '#332722']]) {
    const rules = css.split(`[data-brand='${brand}'] {`)[1].split('}')[0]
    const token = name => rules.match(new RegExp(`--${name}:\\s*(#[a-f0-9]{6});`))[1]
    assert.equal(token(`${brand}-bg-primary`), paper)
    assert.equal(token('brand-nav-bg'), nav)
    for (const surface of ['bg-primary', 'surface', 'bg-secondary']) {
      for (const text of ['text-primary', 'text-secondary', 'accent']) {
        assert.ok(contrast(token(`${brand}-${text}`), token(`${brand}-${surface}`)) >= 4.5, `${brand}: ${text} on ${surface}`)
      }
    }
    assert.ok(contrast(paper, nav) >= 4.5)
    assert.ok(contrast('#ffffff', token('brand-action')) >= 4.5)
  }
})
