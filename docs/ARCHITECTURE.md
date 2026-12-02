# Architecture

## Routing and components

`src/app/` is the Next.js App Router boundary. Route files compose pages and delegate feature work; `src/app/layout.tsx` owns shared navigation, footer, fonts, and metadata. Root `error.tsx`, `global-error.tsx`, and `not-found.tsx` provide recovery and 404 UI.

`src/features/<domain>/` owns domain-specific components, content, services, data, and types. Current domains are:

- `marketing`: page sections used by the home, services, and clients routes.
- `blogs`: blog preview, Markdown, content service, blog types, and fallback content.
- `careers`: job Markdown, content service, job types, and fallback listings/details.
- `contact`: the interactive contact form.

`src/components/layout/` contains shared site chrome. `src/components/ui/` contains reusable presentation/animation components. Shared infrastructure belongs in `src/lib/`; only genuinely global types should be added outside a feature.

The `@/*` TypeScript alias resolves to `src/*`.

## Content flow

Blog and job Markdown lives in each feature's `content/` folder. Feature services in `services/content.ts` call `src/lib/markdown-content.ts` to read and parse it. Route pages use these services and `generateStaticParams()` for static detail pages. Listing pages use fallback records when no Markdown entries are available; detail pages also support known fallback slugs, while unknown slugs return 404. Markdown read/parse errors are allowed to surface instead of being silently replaced with fallback data.

## Rendering and state

Pages are Server Components by default. Client code is limited to interactions and browser animation: `src/features/contact/components/contact-form.tsx` owns its local form state, while `src/components/ui/fade-in.tsx` uses GSAP. There is no global client store, database, or API layer; route and content data are static.

The contact form currently shows a simulated success state after a delay and does not deliver submissions. Connect it to an approved endpoint before relying on that message operationally.

## Errors

The app currently requires no environment variables. Add validated configuration only when a feature actually needs environment-specific values.

Route errors render a safe retry message; the global boundary includes its own `<html>` and `<body>`. Error logs contain the Next.js digest rather than displaying internal error details. Missing routes use the shared not-found page.
