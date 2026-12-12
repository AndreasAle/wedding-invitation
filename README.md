# Alex & Diana — Luxury Digital Wedding Invitation

A mobile-first, single-page interactive wedding invitation recreated from the
reference recording: a sealed embossed envelope that unfolds into a cinematic
watercolour invitation, followed by thirteen scroll-revealed sections.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP + ScrollTrigger ·
lucide-react · Playwright (visual + interaction testing)

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle in dist/
npm run preview
```

## Editing the wedding

Everything that changes from couple to couple lives in **`src/config/wedding.ts`**:
names, date (drives the countdown), venue + maps query, running order, hotels,
dress-code palette, bank details, registry link, gallery, music and the RSVP
endpoint.

Copy that lives in **`src/i18n/translations.ts`** — `en`, `fr` and a complete
`id` (Indonesian) translation. To offer Indonesian in the floating switcher, add
it to `locales` in the config:

```ts
locales: ['en', 'fr', 'id'],
```

## RSVP

`weddingConfig.rsvp.endpoint` is `null`, so the form runs in **demo mode**: it
validates input, shows the loading and success states, and tells the guest in
plain language that nothing is sent or stored. Set `endpoint` to a real URL
(Formspree, Getform, your own API) and the same form POSTs JSON
(`{ attending, name, contact, message }`) and reports real success/error.

## Music

`public/audio/ambience.mp3` is an original instrumental loop generated for this
project — no third-party licence applies. Playback only ever starts from the
user's tap on the control, with a GSAP volume fade in and out. Swap the file and
`music.src` to use your own licensed track.

## Artwork

All illustrations in `public/img/` are watercolour assets prepared from the
supplied art kit: the embossed envelope paper (tiled seamlessly), the gold wax
seal, the lakeside proposal hero, four matching couple scenes, hotel and venue
paintings, dress-code figures, botanicals, gift box and the closing sunset.
Styles, palette and character identity are consistent across the set.

## Accessibility & motion

Labelled form controls with inline validation, `aria-expanded` accordions,
`aria-pressed` toggles, keyboard-navigable lightbox (arrows + Escape), visible
focus rings, and full `prefers-reduced-motion` support — the intro collapses to
a short fade and scroll reveals resolve instantly.

## Testing

`shoot.mjs`, `sizes.mjs`, `funct.mjs` and `record.mjs` in the project parent
drive a real Chromium through Playwright: breakpoint sweeps at 320/375/390/430/
768/1440 (zero horizontal overflow), the full interaction suite, and a recorded
walkthrough of the envelope opening.
