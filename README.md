# Kopec Visuals

Portfolio of Logan Kopec, a photographer in DC, Maryland and Virginia.
Live at https://kopecvisuals.nagweeb.workers.dev/

Built with Astro. It is a static site with no cookies, no analytics and no outside requests.

## Run it

Needs Node 22.18 or newer.

```
npm ci
npm run dev
npm run build
```

`npm run build` checks the code, then writes the site to `dist/`. Every push to `main` is built and published by
Cloudflare (Worker `kopecvisuals`, build command `npm run build`, settings in `wrangler.jsonc`).

## Change things

| What | Where |
|---|---|
| Email, Instagram, phone number | `src/data/site.ts` |
| Photos, their captions and order | `src/data/photos.ts` |
| Services on the About page | `src/data/services.ts` |
| Question and button at the end of each gallery page | `close` in `src/data/photos.ts` |
| Questions on the Contact page | `questions` in `src/pages/contact.astro` |
| KV mark | `src/components/Mark.astro` and `public/favicon.svg` |
| Privacy, photo removal and photo use | `src/pages/privacy.astro`. Update it and its date if the site starts using a form service, analytics or a shop. |

**Add photos:** put the original files in `originals/drive/sports`, `news` or `events` (kept off GitHub), run
`node scripts/photos.mjs`, then list and describe each one in `src/data/photos.ts`.

**Take a photo down:** remove its line in `src/data/photos.ts`, move the original out of `originals/drive/`, and delete its files in
`public/photos/`. Its name is at the end of the photo's web address.

## Open it to Google

The site asks search engines to stay away until Logan approves it. Then set `live` to `true` in
`src/data/site.ts`. The workers.dev address always stays out of search (`public/_headers`), so this needs an own
domain: add it to the Worker and change `site` in `astro.config.mjs`.

## Check it

After a build, with Google Chrome installed:

```
node scripts/check.mjs   # accessibility, links, photo viewer, contact buttons
node scripts/look.mjs    # pictures of every page in qa/
node scripts/og.mjs      # remakes the share picture from the home page
```

Colors are at the top of `src/styles/global.css`: white page, blue ink `--ink`, navy `--navy`, red `--red`.

The Contact page shows phone, email and Instagram, and a form. The form sends to Formspree (address in `src/data/site.ts`). CAPTCHA must stay off there, or the form can't send. A link like `/contact/?for=sports` opens the form with that kind of project chosen (`sports`, `events`, `photojournalism`, `senior`, `other`). The Formspree project only accepts messages from `kopecvisuals.nagweeb.workers.dev`, so change "Restrict Submissions to Domain" when the site gets its own address.

The home page photo has two layers with the name between them. `node scripts/hero.mjs` makes them from the original and `originals/hero-player.png` (background removed at cutsubject.com).

## Credits

Photos © Logan Kopec, all rights reserved. Typefaces: Barlow and Barlow Condensed by Jeremy Tribby, SIL Open Font License 1.1.
