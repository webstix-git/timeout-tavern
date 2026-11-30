# TimeOut Tavern Website (v1) — Next.js

Next.js conversion of **TimeOut Tavern Website v1**, with all images and fonts stored locally under `public/` (no remote image hosts).

## Run locally

```bash
cd timeout-tavern-v1
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `src/app/` — App Router pages (Home, Menu, Drinks, Specials, Events, Catering, About, Gift Cards, Contact)
- `src/components/` — Header, footer, menu, contact, gift card UI
- `src/data/content.ts` — Menu, drinks, specials, and site copy
- `public/assets/` — Local JPG images (hero, food, logos, printable menus)
- `public/fonts/` — Local Antonio & Figtree WOFF2 fonts

## Notes

- Source HTML remains in `../export/` and is unchanged.
- Order Online links still point to Toast Tab (external ordering).
- Contact form is front-end only (success state in UI); wire to your backend/email when ready.
