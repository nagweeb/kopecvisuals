# Kopec Visuals

Portfolio of Logan Kopec, a photographer and videographer in DC, Maryland and Virginia.
Live at https://nagweeb.github.io/kopecvisuals/

Built with Astro. It is a static site with no cookies, no analytics and no outside requests.

## Run it

Needs Node 22.18 or newer.

```
npm ci
npm run dev
npm run build
```

`npm run build` checks the code, then writes the site to `dist/`. Every push to `main` publishes it through
`.github/workflows/deploy.yml`.

## Change things

| What | Where |
|---|---|
| Email, Instagram, phone number | `src/data/site.ts`. The phone number shows on the Contact page once `phone` is filled in. |
| Photos, their captions and order | `src/data/photos.ts` |
| Services on the About page | `src/data/services.ts` |
| Privacy, photo removal and photo use | `src/pages/privacy.astro`. Update it and its date if the site starts using a form service, analytics or a shop. |

**Add photos:** put the original files in `originals/drive/sports`, `news` or `events` (kept off GitHub), run
`node scripts/photos.mjs`, then list and describe each one in `src/data/photos.ts`.

**Take a photo down:** remove its line in `src/data/photos.ts`, move the original out of `originals/drive/`, and delete its files in
`public/photos/`. Its name is at the end of the photo's web address.

## Open it to Google

The site asks search engines to stay away until Logan approves it. Then set `PUBLIC_LIVE` to `"yes"` in
`.github/workflows/deploy.yml`. For an own domain, also change `SITE_URL` and `BASE_PATH` there.

## Check it

After a build, with Google Chrome installed:

```
node scripts/check.mjs   # accessibility, links, photo viewer, contact form
node scripts/look.mjs    # pictures of every page in qa/
node scripts/og.mjs      # remakes the share picture from the home page
```

Colors are at the top of `src/styles/global.css`: navy `--night`, red `--red`, blue `--blue`.

Set `BASE_PATH=/kopecvisuals` for both the build and the checks to test it the way it is published.

## Credits

Photos © Logan Kopec, all rights reserved. Typeface: Mona Sans by GitHub, SIL Open Font License 1.1.
