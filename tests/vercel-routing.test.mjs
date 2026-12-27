import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { createVercelConfig, writeVercelConfig } from '../scripts/configure-vercel-backend.mjs'

test('committed routing sends SEO responses and their bundles to the same backend release', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
  const backend = 'https://spoorthi-infra.onrender.com'
  assert.deepEqual(config, createVercelConfig(backend))
  for (const url of ['/', '/index.html', '/spoorthi', '/tejes', '/tejes/projects/sample', '/admin', '/spoorthi/admin', '/robots.txt', '/sitemap.xml', '/healthz', '/assets/index-abcdefgh.js', '/assets/index-abcdefgh.css', '/api/unknown', '/uploads/sample.webp']) {
    const rule = config.routes.find(route => route.src && new RegExp(route.src).test(url))
    assert.ok(rule, url)
    assert.equal(url.replace(new RegExp(rule.src), rule.dest), backend + url)
  }
  assert.deepEqual(config.routes.at(-1), { handle: 'filesystem' })
  for (const url of ['/assets/tejes/room.webp', '/favicon.svg', '/missing.png']) {
    assert.ok(config.routes.every(rule => !rule.src || !new RegExp(rule.src).test(url)), url)
  }
  assert.ok(createVercelConfig().rewrites.every(rule => !rule.source.includes('api') && !rule.source.includes('uploads')))
})

test('backend configuration accepts only a bare HTTPS origin', () => {
  for (const origin of ['http://backend.example.test', 'https://user:secret@backend.example.test', 'https://backend.example.test/api', 'https://backend.example.test/?key=secret', 'https://backend.example.test/#fragment']) {
    assert.throws(() => createVercelConfig(origin))
  }
})

test('generated backend routing is valid JSON on disk and leaves no placeholder destination', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'spoorthi-vercel-routing-'))
  try {
    const destination = path.join(directory, 'vercel.json')
    await writeVercelConfig(destination, 'https://backend.example.test')
    const config = JSON.parse(await readFile(destination, 'utf8'))
    assert.deepEqual(config, createVercelConfig('https://backend.example.test'))
    assert.ok(config.routes.filter(rule => rule.dest).every(rule => rule.dest.startsWith('https://backend.example.test/')))
  } finally { await rm(directory, { recursive: true, force: true }) }
})
