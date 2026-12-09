# TBAgri website

Corporate site for TBAgri (rice sector, Cuba). Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4. Spanish (default) and English.

## Run locally
```
npm install
npm run dev        # http://localhost:3000 → redirects to /es or /en
npm run lint
npm run typecheck  # generates route types, then tsc
npm run build      # stop the dev server first
```

## Layout
- `src/app/[locale]/` — landing page plus `productos`, `tiendas`, `contacto`
- `src/components/sections/` — landing sections; `src/components/ui/` — carousel, stepper, tabs, accordion
- `src/content/` — all text, ES and EN (`types.ts` defines the shape)
- `src/proxy.ts` — redirects paths without a locale
- `public/images/` — images cropped from the design PDF (`scripts/extract-assets.py`)

## Docs
- `docs/PLAN-frontend.md` — frontend plan
- `docs/specs/` — interaction states and CTA copy
- `docs/assets-todo.md` — images and content still to come from the client
