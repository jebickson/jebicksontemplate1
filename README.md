# Jebickson portfolio — animated chapters

## Run

Open this folder in VS Code. In the PowerShell terminal run:

```
npm.cmd run dev
```

Open http://127.0.0.1:4173. Node.js 20+ is required; no package installation is needed.

## Current version

The project gallery, search/filter controls, project dialogs, and certification section have been removed as requested. The experience descriptions remain under Experience.

The landing page now uses six JEBICK letter cards inspired by https://www.designhouse.co.kr/explore. Cards enter with staggered motion, expand on hover, and open animated full-screen chapters. Previous/next buttons, left/right keyboard navigation, Escape dismissal, mobile horizontal scrolling, chapter swipe handling, and reduced-motion support are included. Biography, experience, contact, and résumé remain available.

This is an original adaptation, not the reference site's exact animation engine. Personal content is drawn from https://jebickson.vercel.app/. Existing asset files and projects.js are retained locally but the removed gallery and certificates are not displayed.

## Build and deployment

Run `npm.cmd run build`. The output is dist/. Vercel settings are in vercel.json (Other preset, npm run build, dist output). No deployment has been changed.

## Checks

Production build and JavaScript syntax passed. Browser checks at 1280px and 390px confirmed chapter opening, next navigation, keyboard wrapping, Escape dismissal, removal of gallery/certification sections, and no page-wide horizontal overflow. No console errors were observed. Touch swipe logic is implemented but was not tested on physical hardware.
