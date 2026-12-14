# Bristle — marketing site

Marketing site for **Bristle**, an iOS photo-cleaning app, now in public beta.
The landing page sends people to the TestFlight public link (with a QR code on
wide screens), and the site hosts `/privacy` and `/support`, which the app
links to from Settings. It has no backend, collects nothing through forms, and
builds with no environment variables. Vercel Web Analytics counts page views.

Built with Next.js 16 (App Router, Cache Components), TypeScript (strict),
Tailwind CSS v4, Motion and MDX.

## Local setup

Requires Node 20+ and pnpm 10.

```bash
pnpm install
pnpm dev    # http://localhost:3000
```

## Scripts

| Script              | What it does                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `pnpm dev`          | Dev server with hot reload                                           |
| `pnpm build`        | Production build (all routes prerender as static)                    |
| `pnpm start`        | Serve the production build                                           |
| `pnpm typecheck`    | Generate route types, then `tsc --noEmit`                            |
| `pnpm lint`         | ESLint (Next core-web-vitals + TypeScript rules, Prettier-safe)      |
| `pnpm format`       | Format everything with Prettier (sorts Tailwind classes)             |
| `pnpm format:check` | Check formatting without writing                                     |
| `pnpm check`        | typecheck + lint + format:check + build, which is what CI should run |

## Project structure

```
app/
  layout.tsx            Root layout: fonts, header, footer, site-wide metadata
  page.tsx              Landing page (/)
  privacy/page.tsx      /privacy (renders content/privacy.mdx)
  support/page.tsx      /support (renders content/support.mdx)
  globals.css           Design tokens (@theme) and base styles
  opengraph-image.tsx   Social share image (next/og), shared by all routes
  icon.png, apple-icon.png  The app icon (favicon, Apple touch icon)
  robots.ts, sitemap.ts
components/
  ui/                   Primitives: Button, Card, Badge, Logo, Prose, Reveal, icons
  sections/             Page sections: SiteHeader, SiteFooter, Hero, BetaCta,
                        TrustCard, ContentPage, PhoneMockup/
  motion-provider.tsx   LazyMotion + reduced-motion config
content/                MDX copy for content pages (edit text here)
lib/
  site.ts               Name, URL, TestFlight link, support email, footer links
  content.ts            ContentMeta type + metadata helper for MDX pages
  brand.ts              Raw brand colors for next/og and <meta theme-color>
  og.tsx                Share-image rendering
  motion.ts             Easing, springs and stagger timing
public/
  bristle-icon.png      The app icon at 512 px (header and share image)
  beta-qr.svg           QR code for the TestFlight link (see below)
  mockup/               Photos used by the phone mockup and share image
assets/fonts/           TTFs used only by generated images (OFL, see LICENSE.md)
```

### Design tokens

All colors, type sizes, radii, shadows and named spacing live in the `@theme`
block of `app/globals.css` and are used through Tailwind utilities
(`bg-canvas`, `text-ink-muted`, `shadow-card`, `h-control`…). Don't hard-code
values in components. If a value is missing, add a token. `lib/brand.ts`
mirrors the few colors needed outside CSS. Colors follow the light theme in the
app's `DESIGN.md`; when the app's palette changes, update both files together.

### App icon and QR code

The icon comes from the app repo's
`Assets.xcassets/AppIcon.appiconset/Bristle-Icon.png` (1024 px), resized with
`sips -Z <size>` into `public/bristle-icon.png` (512), `app/apple-icon.png`
(180) and `app/icon.png` (48).

`public/beta-qr.svg` was generated once, in the brand's ink on surface:

```bash
pnpm dlx qrcode -t svg -d 1f1b18ff -l fffdf9ff -m 4 -o public/beta-qr.svg \
  "https://testflight.apple.com/join/pY3we6xZ"
```

If the TestFlight link changes, update `site.testflightUrl` in `lib/site.ts`,
regenerate the QR code, and scan it with an iPhone.

## Adding a content page

Content pages (`/privacy`, `/support`) are MDX, so copy can be edited without
touching components. To add one, e.g. `/press`:

1. Create `content/press.mdx` exporting
   `export const meta = { title, description, updated: "YYYY-MM-DD" }`.
2. Create `app/press/page.tsx` by copying `app/support/page.tsx` and swapping
   the import and path.
3. Add it to `navLinks` in `lib/site.ts` (footer) and to `app/sitemap.ts`.

Keep every claim on `/privacy` and `/support` in line with the app's code.

## Before the App Store launch

- Swap the TestFlight CTA for the App Store link once the app has an App Store
  ID.
- Recheck `/privacy` against the app: analytics events, SDKs and settings.

## Notes

- **Fonts:** headings use New York and body text uses SF on Apple devices.
  Elsewhere they fall back to Newsreader and Inter, loaded with `next/font`
  and not preloaded, since Apple devices never need them.
- **Motion:** the page-load entrance is pure CSS, so it paints before
  hydration. The phone loop uses Motion via `LazyMotion`.
  Everything respects `prefers-reduced-motion`.
- **Lighthouse** (local production build, simulated mobile / desktop):
  95+ in every category on all routes.
