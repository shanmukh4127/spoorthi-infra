# Spoorthi Infra

## Purpose

Spoorthi Infra is a React website with a self-hosted Node administrator server for the Spoorthi Infra and Tejes Interiors experiences.

## Tech stack

- React
- React Router
- Vite
- Oxlint

## Website

- `/` — practice gateway for Spoorthi Infra and Tejes Interiors.
- `/spoorthi` — responsive architecture and construction home page.
- `/spoorthi/civil-construction` and `/spoorthi/design-3d` — services and design process.
- `/spoorthi/projects` — filterable architectural concept collection with individual galleries.
- `/spoorthi/vr` — interactive concept image explorer with viewpoints, zoom, pan, and keyboard controls.
- `/spoorthi/contact` — project planner and validated enquiry preparation.
- `/tejes` — Tejes Interiors home, with interior services and contact routes.

The displayed studies and illustrations are concepts, not completed client projects. Replace them with approved project photography and facts when available.

## Contact configuration

Public contact details are configured in `src/data/shared/contact.js`. Both brands submit enquiries to the shared workspace inbox. Spoorthi visitors can also prepare a copy of their brief. The planner displays monetary estimates when approved rates have been entered in workspace settings.

The workspace also supports consultation availability, follow-up tracking, approved testimonials and optional enquiry notifications. See [launch readiness](docs/launch-readiness.md) for setup and remaining business inputs.

## Development

`npm run dev` starts the website and its local public-data service together. The Spoorthi home page's three featured project cards work without administrator setup. To enable admin edits, see [server setup and deployment](docs/deployment.md) and `.env.example`. Admin access requires your own configured credentials; no demo password is enabled.

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Verification

```bash
npm run lint
npm test
npm run build
npm run preview
```

`npm run preview` serves the built frontend with the local public-data service. `npm start` runs the standalone Node server; without local credentials it enables public viewing only. Production requires server credentials, HTTPS and persistent storage. Static-only hosting cannot provide the APIs. Vite and the Node server supply the SPA fallback for nested routes.
