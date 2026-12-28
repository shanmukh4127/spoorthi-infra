const tejasImage = '/assets/tejes/cinematic/photoreal/01-first-impression'

export const spoorthyHomeHero = {
  src: '/assets/spoorthi/architecture.webp',
  srcSet: '/assets/spoorthi/architecture-480.webp 480w, /assets/spoorthi/architecture-800.webp 800w, /assets/spoorthi/architecture-1120.webp 1120w, /assets/spoorthi/architecture.webp 1536w',
  sizes: '(max-width: 820px) 100vw, max(54vw, clamp(540px, 64.5vw, 975px))',
}

export const tejasHomeHero = {
  src: `${tejasImage}-1280.webp`,
  srcSet: `${tejasImage}-640.webp 640w, ${tejasImage}-960.webp 960w, ${tejasImage}-1280.webp 1280w, ${tejasImage}-1672.webp 1672w`,
  sizes: '(max-width: 820px) 100vw, 58vw',
}

export const tejasMobileHero = {
  media: '(max-width: 600px)',
  srcSet: `${tejasImage}-portrait-480.webp 480w, ${tejasImage}-portrait-640.webp 640w`,
  sizes: '100vw',
}
