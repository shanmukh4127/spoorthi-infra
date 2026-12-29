export const furnitureCollectionLabel = 'Spoorthy X Tejas'

export const furnitureCategories = Object.freeze({
  sofas: 'Sofas',
  recliners: 'Recliners',
  'sofa-beds': 'Sofa Cum Beds',
  cots: 'Cots',
  headboards: 'Headboards',
  'dining-sets': 'Dining Sets',
  'dressing-tables': 'Dressing Tables',
  'puppy-chairs': 'Puppy Chairs',
})

export const defaultFurniturePage = Object.freeze({
  title: 'The Furniture Collection',
  intro: 'Explore seating, bedroom furniture and dining sets from Spoorthy Infra and Tejas Interiors.',
  heroImage: '',
  heroAlt: '',
  showConcepts: true,
})

export const furnitureItemDefaults = Object.freeze({
  name: '', category: 'sofas', description: '', material: '', dimensions: '', image: '', imageAlt: '', order: 0, published: false,
})

export const furnitureLimits = Object.freeze({
  title: 90, intro: 360, heroAlt: 180, name: 100, description: 600, material: 100, dimensions: 100, imageAlt: 180,
})

const assetRoot = '/assets/furniture/'

export const furnitureConceptHero = Object.freeze({
  image: `${assetRoot}collection-hero.webp`,
  mobileImage: `${assetRoot}collection-hero-720.webp`,
  alt: 'Ivory curved sofa in a softly lit room with oak and stone details',
})

export const furnitureConcepts = Object.freeze([
  ['curve', 'sofas', 'Curved Sofa', 'A rounded profile with continuous arms and softly textured upholstery.'],
  ['sectional', 'sofas', 'Modular Sectional', 'Low-backed seating with an extended chaise for open living rooms.'],
  ['three-seater', 'sofas', 'Tailored Three-Seater', 'Straight lines, warm leather and a slim timber base.'],
  ['recliners', 'recliners', 'Lounge Recliner', 'A generously cushioned seat with a raised footrest.'],
  ['sofa-beds', 'sofa-beds', 'Convertible Sofa', 'An upholstered sofa-bed concept for rooms that double as guest space.'],
  ['cots', 'cots', 'Platform Cot', 'A low timber platform with a clean, open silhouette.'],
  ['headboards', 'headboards', 'Fluted Headboard', 'Vertical channels and upholstered edges soften the room.'],
  ['dining-sets', 'dining-sets', 'Oval Dining Set', 'An oval oak table paired with four upholstered chairs.'],
  ['dressing-tables', 'dressing-tables', 'Walnut Dressing Table', 'A fluted timber vanity with a rounded mirror and companion stool.'],
  ['puppy-chairs', 'puppy-chairs', 'Rounded Puppy Chair', 'A petite occasional seat with soft, rounded cushions.'],
].map(([id, category, name, description]) => ({ id: `concept-${id}`, category, name, description, image: `${assetRoot}${id}.webp`, concept: true })))
