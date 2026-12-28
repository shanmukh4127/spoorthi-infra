import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { DatabaseSync } from 'node:sqlite'
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { availableConsultations, defaultConsultation, formatConsultation, validConsultation } from '../src/data/shared/consultation.js'
import { publicPricing } from '../src/data/shared/publicPricing.js'
import { publicTestimonials } from '../src/data/shared/testimonials.js'
import { readShortlist, toggleShortlist } from '../src/data/shared/shortlist.js'
import { translateInterface } from '../src/data/shared/telugu.js'
import { pricingConfig } from '../src/data/spoorthi/estimator.js'
import { sitemapXml, renderPageMetadata } from '../server/seo.mjs'
import { createApp } from '../server/app.mjs'
import { createExperienceStore } from '../server/experience-metrics.mjs'
import { experienceRoute } from '../src/data/shared/experience.js'

test('consultations respect the schedule, lead time and existing requests', () => {
  const now = Date.parse('2026-12-21T04:00:00Z')
  const config = { enabled: true, weekdays: [1], start: '10:00', end: '12:00', duration: 30 }
  assert.equal(validConsultation(config), true)
  assert.deepEqual(availableConsultations(defaultConsultation, [], now), [])
  assert.equal(validConsultation({ ...config, end: '09:00' }), false)
  const slots = availableConsultations(config, [], now)
  assert.equal(slots[0], '2026-12-21T10:30')
  const reserved = [{ bookingSlot: slots[0], bookingStatus: 'Requested' }, { bookingSlot: slots[1], bookingStatus: 'Confirmed' }, { bookingSlot: slots[2], bookingStatus: 'Cancelled' }]
  const remaining = availableConsultations(config, reserved, now)
  assert.ok(!remaining.includes(slots[0]) && !remaining.includes(slots[1]) && remaining.includes(slots[2]))
  assert.ok(formatConsultation(slots[0]).length)
})

test('pricing and testimonials publish only approved usable records', () => {
  const type = pricingConfig.projectTypes[0].value
  const scope = pricingConfig.scopes[0].value
  const pricingRates = { [type]: { [scope]: { base: { min: 100, max: 150 } } } }
  assert.equal(publicPricing({ pricingRates }), null)
  assert.deepEqual(publicPricing({ pricingApproved: true, pricingRates }), pricingRates)
  assert.equal(publicPricing({ pricingApproved: true, pricingRates: { [type]: { [scope]: { base: { min: 150, max: 100 } } } } }), null)
  const testimonials = [{ brand: 'Spoorthy Infra', author: 'A', quote: 'A quote', approved: true }, { brand: 'Spoorthy Infra', author: 'B', quote: 'Draft', approved: false }, { brand: 'Tejas Interiors', author: 'C', quote: 'Another', approved: true }]
  assert.deepEqual(publicTestimonials({ testimonials }, 'Spoorthy Infra'), [testimonials[0]])
})

test('shortlists stay bounded and interface translations have a fallback', () => {
  assert.deepEqual(readShortlist('["a","a","b",null,"c","d"]'), ['a', 'b', 'c'])
  assert.deepEqual(readShortlist('invalid'), [])
  assert.deepEqual(toggleShortlist(['a', 'b', 'c'], 'd'), ['a', 'b', 'c'])
  assert.deepEqual(toggleShortlist(['a', 'b'], 'a'), ['b'])
  assert.notEqual(translateInterface('Contact', 'te'), 'Contact')
  assert.equal(translateInterface('Client supplied text', 'te'), 'Client supplied text')
})

test('page metadata and sitemap use the public origin and omit workspace pages', () => {
  const projects = [{ id: 'sample-study', brand: 'Spoorthy Infra', title: 'Study & plan', description: 'A study' }]
  const xml = sitemapXml('https://example.test', projects)
  assert.match(xml, /https:\/\/example\.test\/spoorthi\/projects\/sample-study/)
  assert.doesNotMatch(xml, /\/admin/)
  const html = renderPageMetadata('<html><head><title>Site</title><meta name="description" content="Site" /></head></html>', '/spoorthi/projects/sample-study', 'https://example.test', projects)
  assert.match(html, /Study &amp; plan/)
  assert.match(html, /rel="canonical"/)
  const shell = '<html><head><title>Site</title></head></html>'
  const spoorthyHome = renderPageMetadata(shell, '/spoorthi/', 'https://example.test', projects)
  assert.match(spoorthyHome, /rel="preload" as="image" imagesrcset="\/assets\/spoorthi\/architecture-480.webp/)
  const tejasHome = renderPageMetadata(shell, '/tejes', 'https://example.test', projects)
  assert.equal(tejasHome.match(/rel="preload" as="image"/g).length, 2)
  assert.doesNotMatch(html, /rel="preload" as="image"/)
})

test('performance aggregates use page groups and a seven-day percentile', () => {
  const database = new DatabaseSync(':memory:')
  const store = createExperienceStore(database)
  try {
    const now = Date.parse('2026-12-21T12:00:00Z')
    assert.equal(experienceRoute('/spoorthi/projects/example'), 'spoorthi-projects')
    assert.equal(experienceRoute('/admin'), null)
    assert.equal(store.record({ route: 'spoorthi-projects', name: 'LCP', value: 100 }, now - 8 * 86400000), true)
    for (const value of [1000, 1100, 1200, 1300]) assert.equal(store.record({ route: 'spoorthi-projects', name: 'LCP', value }, now), true)
    assert.equal(store.record({ route: 'unknown', name: 'LCP', value: 1 }, now), false)
    assert.equal(store.record({ route: 'spoorthi-projects', name: 'LCP', value: -1 }, now), false)
    assert.deepEqual(store.summary(now), [{ route: 'spoorthi-projects', name: 'LCP', samples: 4, p75: 1200 }])
  } finally { store.close(); database.close() }
})

test('public business flows persist enquiries and reserve consultation times', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'spoorthi-product-'))
  let app
  try {
    const seedPath = path.join(directory, 'seed.json')
    const distDirectory = path.join(directory, 'dist')
    await mkdir(distDirectory)
    await writeFile(path.join(distDirectory, 'index.html'), '<html><head><title>Site</title><meta name="description" content="Site" /></head><body></body></html>')
    await writeFile(seedPath, JSON.stringify({ projects: [], services: [], enquiries: [], settings: { consultation: { enabled: true, weekdays: [0, 1, 2, 3, 4, 5, 6], start: '00:00', end: '23:59', duration: 15 }, testimonials: [{ brand: 'Tejas Interiors', author: 'Example', quote: 'Approved example', approved: true }, { brand: 'Tejas Interiors', author: 'Draft', quote: 'Draft', approved: false }] } }))
    const sent = []
    const origin = 'http://localhost:5173'
    app = await createApp({ dataDirectory: path.join(directory, 'data'), distDirectory, seedPath, origin, secureCookies: false, allowUnconfiguredAdmin: true, notifications: { from: 'from@example.test', to: 'to@example.test', deliver: async message => { sent.push(message) } } })
    await new Promise(resolve => app.server.listen(0, '127.0.0.1', resolve))
    const base = `http://127.0.0.1:${app.server.address().port}`
    assert.equal((await fetch(`${base}/healthz`)).status, 200)
    const publicData = await (await fetch(`${base}/api/public/projects`)).json()
    assert.equal(publicData.testimonials.length, 1)
    assert.equal((await (await fetch(`${base}/api/public/pricing`)).json()).rates, null)
    assert.equal((await (await fetch(`${base}/api/public/experience`)).json()).enabled, false)
    const { slots } = await (await fetch(`${base}/api/public/consultations`)).json()
    assert.ok(slots.length)
    const body = { name: 'Example Client', email: 'client@example.test', type: 'interior', area: '', message: 'Discuss the interior project.', brand: 'Tejas Interiors', bookingSlot: slots[0], submissionId: randomUUID() }
    const submit = data => fetch(`${base}/api/public/enquiries`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify(data) })
    assert.equal((await submit(body)).status, 201)
    assert.equal((await submit(body)).status, 200)
    assert.equal((await submit({ ...body, submissionId: randomUUID() })).status, 409)
    const updated = await (await fetch(`${base}/api/public/consultations`)).json()
    assert.ok(!updated.slots.includes(slots[0]))
    const page = await (await fetch(`${base}/spoorthi/contact`)).text()
    assert.match(page, /Contact Spoorthy Infra/)
    assert.equal(sent.length, 1)
    assert.match(sent[0].subject, /Tejas Interiors/)
  } finally {
    if (app) await app.close()
    await rm(directory, { recursive: true, force: true })
  }
})
