# TKJ website maintenance

## Commands

- Install dependencies: `npm install`
- Development preview: `npm run dev`
- Lint: `npm run lint`
- Production build: `npm run build`
- Preview an existing build: `npm run preview` (http://localhost:4173)
- Build and preview: `npm run serve`
- With the production preview running, execute browser checks: `npm run test:ui`

Browser checks use installed Chrome or Edge. Set `CHROME_EXECUTABLE` to select another executable, or `BASE_URL` to use another local preview. Screenshots and results go into the ignored `artifacts/` directory. EmailJS requests are intercepted; tests never send actual inquiries.

## Structure

Routes are `/`, `/profile`, and `/products`. Contact is the Home `#contact` section; product details open in dialogs. Unknown routes return Home.

`src/data/` holds canonical services, products, projects, clients, and contact records. Shared layout, actions, section headings, modal behavior, and route scrolling live in `src/components/UI/`. `src/assets/styles/index.css` contains brand tokens, typography, base styles, and the Tailwind entrypoint. Component/page styles are separate files beside it.

Tailwind 2 remains in place. CRA processes CSS directly; there is no separate generated Tailwind file to maintain. The preview server supports SPA fallbacks and media range responses. Existing EmailJS service/template/field names and Vercel Analytics are preserved.

## Brand and content

The UI retains cyan `#0EA5E9`, slate `#334155`, and deep slate `#1E293B`. Small accent text uses `#0369A1`. The official logo artwork is unchanged. Headings use Barlow; body copy uses DM Sans.

All 8 services / 32 scopes, 9 products / 34 images, 26 gallery records, and 20 client logos are retained. Existing performance figures 123+, 30+, 43+, and 34+ are unchanged; their current business accuracy was not independently established. Ambiguous technical wording and client names remain as supplied. Approved straightforward copy corrections were applied.

Original assets are preserved. The 39.4 MiB PDF loads when opened or downloaded. The 48.1 MiB company video uses native controls and `preload="none"`. Below-fold project/product images and client logos load lazily.

Priority candidates for higher-resolution originals:

- `src/assets/img/division.png`: 320×427; the prominent feature now uses an existing larger site photo.
- `src/assets/img/gallery2.png`: 383×287.
- `src/assets/img/gallery4.png`: 364×273.
- Product covers `air-grillie.jpg`, `airdamper.jpg`, and `square-duct.jpg`: 400×300.
- `airdamper2.jpg`: 260×260; initial PU duct images are approximately 448×356.

Some product files named `.jpg` contain WebP data. Original filenames remain compatible with existing imports. Large client exports and the video/PDF can be reduced if smaller approved originals become available.

## Verification and limits

The browser check covers all routes at 375, 768, 1280, and 1440px; heading structure; overflow; axe WCAG A/AA checks; service keyboard navigation; product/gallery dialogs; mobile navigation; downloads; video recovery/ranges; and mocked contact-form submission.

The retained CRA/Tailwind dependencies have legacy audit findings. This overhaul does not include a framework migration or breaking dependency audit fixes. Node 24 may print the upstream CRA `fs.F_OK` deprecation notice. Real EmailJS delivery depends on the existing provider configuration and was not exercised with live email.

The existing MIT license and template attribution remain in `LICENSE.md`.
