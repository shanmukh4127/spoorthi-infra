import { defaultFurniturePage, furnitureCategories, furnitureLimits } from '../src/data/shared/furnitureCollection.js'

const maxItems = 150
const uploadPath = /^\/uploads\/[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}\.(?:jpg|png|webp)$/i

function invalid(message) {
  throw Object.assign(new Error(message), { status: 400 })
}

function textField(value, field) {
  if (typeof value !== 'string' || value.length > furnitureLimits[field]) invalid(`Invalid furniture field: ${field}.`)
  return value.trim()
}

function imageField(value) {
  if (value !== '' && (typeof value !== 'string' || !uploadPath.test(value))) invalid('Choose a photo uploaded through the admin dashboard.')
  return value
}

function validatePage(page) {
  if (!page || typeof page.showConcepts !== 'boolean') invalid('Invalid collection page settings.')
  const title = textField(page.title, 'title')
  if (!title) invalid('Enter a collection heading.')
  return {
    title,
    intro: textField(page.intro, 'intro'),
    heroImage: imageField(page.heroImage),
    heroAlt: textField(page.heroAlt, 'heroAlt'),
    showConcepts: page.showConcepts,
  }
}

function validateItems(items) {
  if (!Array.isArray(items) || items.length > maxItems) invalid(`Add up to ${maxItems} furniture pieces.`)
  const ids = new Set()
  return items.map(item => {
    if (!item || typeof item.id !== 'string' || !/^[a-z0-9-]{1,64}$/i.test(item.id) || ids.has(item.id) || !Object.hasOwn(furnitureCategories, item.category) || typeof item.published !== 'boolean' || !Number.isSafeInteger(item.order) || item.order < 0 || item.order > 9999) invalid('Check the category, publication status and display order.')
    const name = textField(item.name, 'name')
    const image = imageField(item.image)
    if (!name || (item.published && !image)) invalid('Each piece needs a name. Upload a photo before publishing.')
    ids.add(item.id)
    return {
      id: item.id, category: item.category, name, image, published: item.published, order: item.order,
      description: textField(item.description, 'description'),
      material: textField(item.material, 'material'),
      dimensions: textField(item.dimensions, 'dimensions'),
      imageAlt: textField(item.imageAlt, 'imageAlt'),
    }
  })
}

export function createFurnitureCollection(database) {
  database.exec('CREATE TABLE IF NOT EXISTS furniture_collection (id INTEGER PRIMARY KEY CHECK(id=1), revision INTEGER NOT NULL, payload TEXT NOT NULL)')
  database.prepare('INSERT OR IGNORE INTO furniture_collection VALUES (1, 1, ?)').run(JSON.stringify({ page: defaultFurniturePage, items: [] }))
  const select = database.prepare('SELECT revision, payload FROM furniture_collection WHERE id=1')
  const update = database.prepare('UPDATE furniture_collection SET payload=?, revision=revision+1 WHERE id=1 AND revision=?')
  const read = () => {
    const { payload, revision } = select.get()
    return { ...JSON.parse(payload), revision }
  }
  return {
    read,
    publicView() {
      const { page, items } = read()
      return {
        page,
        items: items.filter(item => item.published).sort((left, right) => left.order - right.order).map(({ published: _published, order: _order, ...item }) => item),
      }
    },
    save(input) {
      if (!Number.isSafeInteger(input?.revision)) invalid('Reload the collection and try again.')
      const page = validatePage(input.page)
      const items = validateItems(input.items)
      if (!update.run(JSON.stringify({ page, items }), input.revision).changes) {
        throw Object.assign(new Error('The collection changed in another session. Reload it before saving again.'), { status: 409 })
      }
      return { page, items, revision: input.revision + 1 }
    },
  }
}
