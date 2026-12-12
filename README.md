# Omer OS

My developer portfolio, built as a late-90s desktop. It boots like an old PC, shows a splash
screen and opens a Netscape-style browser on a GeoCities-style homepage. Around it are working
apps: a contact form dressed as a mail client, a résumé viewer, My Computer, Recycle Bin, Run,
Minesweeper and Paint.

**Live:** <https://omerceder.dev>

![The Omer OS desktop, with the browser open on the homepage](public/og-image.png)

Vite, React 19, strict TypeScript and Tailwind CSS v4. No UI kit and no state library: windows,
menus and apps are built from scratch, and state lives in React reducers and context.

## Running it

Node 24 or newer.

```bash
npm install
npx playwright install chromium   # once, for the browser tests
npm run dev                       # http://localhost:5173
```

## How it's put together

```
src/
  app/        app shell: router, boot → splash → desktop, document titles
  os/         the "operating system": window manager, desktop, taskbar, Start menu
  apps/       one folder per app, plugged into the OS through apps/registry.ts
  site/       the homepage and case-study pages shown inside the browser app
  screens/    full-screen states: boot, splash, screensaver, 404 blue screen
  ui/         presentational Windows 98 primitives (buttons, menus, toolbars, icons)
  content/    every piece of copy and data, typed, in content.ts
  theme/      design tokens and the bevel utilities, in one Tailwind theme file
  hooks/ lib/ generic hooks and framework-free helpers
tests/
  e2e/        Playwright flows, accessibility (axe) and CSP checks, desktop and phone
  visual/     visual regression: approved screenshots, and test-only pages for single apps
scripts/      share-image and icon generators
```

A few choices worth knowing about:

- **The OS knows nothing about the apps.** `src/os/` never imports `src/apps/` (a lint rule
  enforces it). The app shell hands the OS a catalog: each app's title, icon, size and lazy
  component, plus the desktop icons, Start menu and quick-launch buttons generated from it.
  Every app except the browser is code-split.
- **Logic is kept out of components.** The window manager, Minesweeper, Paint, routing and the
  contact form each have a pure module with unit tests, exposed to the UI through a hook.
- **Content is data.** Everything about me lives in `src/content/content.ts`, so changing the
  site's text never means touching a component.
- **One window component.** Drag, resize, focus, minimise and maximise are shared by every app,
  and each window's content sits behind its own error boundary.
- **Plain numbers.** The theme sets one Tailwind spacing unit to 1px, so `w-88` or `gap-3`
  are exact pixel values, matching the design.
- **Real pages for crawlers.** The build writes the head tags, a no-JavaScript fallback, a page
  per case study (with its own share tags), `sitemap.xml`, `robots.txt` and a `404.html`.

## Content

Edit `src/content/content.ts`. It's typed, so a missing field fails the type check and the
build. Pictures go in `public/images/`, and the build stops if `content.ts` points at a file
that isn't there. After changing the content, regenerate the link-preview image with `npm run og`
(with `npm run dev` running).

The contact form posts to [Formspree](https://formspree.io). The form id is public anyway, so
it's in `content.ts`; set `VITE_FORMSPREE_FORM_ID` in `.env.local` to use another form while
developing. Without a form, Send opens the visitor's mail app with the message filled in.

## Deploying

A static build on Vercel, which deploys `main`. `vercel.json` serves the built pages with
`cleanUrls` (anything else gets the 404 page with a real 404 status) and sets the security
headers: a strict Content Security Policy, `nosniff`, a referrer policy, a permissions policy and
`Cross-Origin-Opener-Policy`. `npm run preview` sends the same headers, so the end-to-end tests
fail on any CSP violation. Vercel Web Analytics loads only on the deployed site.

## Scripts

| Script                       | What it does                                                    |
| ---------------------------- | --------------------------------------------------------------- |
| `npm run dev`                | Dev server                                                      |
| `npm run build`              | Type-check and build to `dist/`                                 |
| `npm run preview`            | Serve `dist/` with the production headers                       |
| `npm run lint`               | ESLint, zero warnings                                           |
| `npm run typecheck`          | `tsc` for the app and the tooling                               |
| `npm run format`             | Prettier                                                        |
| `npm run test`               | Unit and component tests (Vitest, Testing Library)              |
| `npm run test:e2e`           | Playwright end-to-end and accessibility tests                   |
| `npm run test:visual`        | Compare every approved screen with its baseline                 |
| `npm run test:visual:update` | Re-approve the screens after an intended change                 |
| `npm run icons`              | Regenerate the favicon and app icons from `public/favicon.svg`  |
| `npm run og`                 | Regenerate `public/og-image.png` (needs the dev server running) |

CI (GitHub Actions) runs lint, type check, formatting, unit tests, the build and the end-to-end
tests on every pull request and push to `main`.

## Visual tests

The site was built to match its design pixel for pixel at 1440×900 and 390×844.
`npm run test:visual` compares each screen with an approved baseline in `tests/visual/approved/`
and fails on any change until it is re-approved. The baselines were recorded on Windows 11, and
font rendering differs between systems, so record your own before using them elsewhere. That is
also why CI leaves them out.

## How it was built

I designed the site and wrote its spec, planned the build in stages and reviewed every change.
Claude Code wrote much of the code under that plan, and the unit, end-to-end, accessibility and
visual tests, run locally and in CI, checked each stage before it was merged.

## License

[MIT](LICENSE)
