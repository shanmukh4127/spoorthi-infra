import { createBrandConfig } from './brandConfig.js'
import { spoorthiTokens } from './spoorthiTokens.js'
import { routePaths } from '../data/routePaths.js'
import { socialLinks } from '../data/shared/socialLinks.js'

export const spoorthiBrand = createBrandConfig({
  id: 'spoorthi',
  name: 'Spoorthy Infra',
  shortDescription: 'Considered architecture, clear planning, and confident construction.',
  industry: 'Construction / Civil Engineering / Infrastructure',
  routeBase: routePaths.spoorthi.home,
  logo: null,
  navigationKey: 'spoorthi',
  primaryCta: { label: 'Let’s talk', path: `${routePaths.spoorthi.contact}#enquiry` },
  secondaryCta: null,
  socialLinks,
  contact: null,
  themeId: 'spoorthi',
  tokens: spoorthiTokens,
  gateway: {
    descriptor: 'Construction · Infrastructure · Engineering',
    cta: 'Enter Spoorthy Infra',
  },
  homeSections: [
    'hero',
    'about',
    'services',
    '2d-design',
    '3d-design',
    'final-output',
    'vr-experience',
    'projects',
    'process',
    'why-spoorthi',
    'cta',
    'footer',
  ],
  designPrinciples: [
    'architectural',
    'engineering-focused',
    'technical',
    'structured',
    'premium',
    'grid-based',
    'architectural-line-details',
  ],
})
