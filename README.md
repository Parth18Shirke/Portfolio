# parthshirke.com

Personal portfolio of Parth Shirke, built with [Astro](https://astro.build). The design is a professional engineering drawing sheet: vellum ground, ink linework, a title block, and projects drawn as numbered details.

## Edit the content

Almost everything you would want to change lives in one file:

```
src/data/content.js   ← name, links, intro, projects, experience, skills, education, certifications
```

Other files:

```
src/pages/index.astro   page structure
src/styles/global.css   all styling (colours and fonts at the top)
src/scripts/site.js     section highlighting, draw-in motion, draggable photo
public/                 photos, fonts, résumé PDF, favicon, CNAME
```

To replace the résumé, overwrite `public/Parth_Shirke_Resume.pdf` and keep the same name.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
```

Needs Node 18.20+ (Node 20 or 22 recommended).

## Deploy on Cloudflare

The site is now built by Astro, so Cloudflare has to run a build first.

**Cloudflare Pages (connected to GitHub):** go to Workers & Pages → your project → Settings → Build, then set:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |

Then push to `main`, and Cloudflare rebuilds the site.

## Adding project screenshots later

Put the images in `public/img/` (for example `public/img/vittabodha.png`), then ask for them to be placed on the matching project sheet.
