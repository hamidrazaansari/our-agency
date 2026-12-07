# Studio landing page

A single-page agency site in Next.js. It has a WebGL particle sky that morphs into a new shape at each section, Lenis smooth scrolling, scroll reveals and a contact form. It's UI only: there's no backend.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Rebrand

- **All text and details:** `lib/site.ts` (brand name, phone, address, founder, services, portfolio, steps, FAQ). Anything marked `PLACEHOLDER` needs your real info.
- **Portfolio screenshots:** put 960×600 images in `public/work/` and point `work[].image` at them. Add `href` to make a card link out.
- **Founder photo:** set `site.founder.photo` (e.g. `/team/founder.webp`). If it's empty, initials are shown.
- **Colours and fonts:** the `:root` variables at the top of `app/globals.css`.

## Where things live

| File | What it does |
| --- | --- |
| `app/page.tsx` | Page markup, all sections |
| `app/globals.css` | All styles |
| `lib/night-sky.js` | WebGL2 particle engine; shapes are staged per section in `MAP` / `STAGE_D` |
| `components/SiteEffects.tsx` | Reveals, smooth scroll, section tracking, HUD dots, magnetic buttons, anchor scrolling |
| `components/ContactForm.tsx` | Form UI. To connect a backend, post `FormData` inside `onSubmit` |
| `components/Selection.tsx` | Shares picked services and form intent between the service rows and the form |
