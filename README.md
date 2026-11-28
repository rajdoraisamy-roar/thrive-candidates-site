# Thrive 360 — Candidates

Multi-page site for the young-adult side of Thrive 360. Static build, content in JSON, edited through Pages CMS.

## Pages

| Path | File | What it is |
|---|---|---|
| `/` | `content/pages/home.json` | Landing page |
| `/program/` | `content/pages/program.json` | The ninety days |
| `/record/` | `content/pages/record.json` | Seven dimensions and the portfolio |
| `/apply/` | `content/pages/apply.json` | Application steps |
| `/faq/` | `content/pages/faq.json` | Questions and answers |

Adding a page: add a template in `src/`, a content file in `content/pages/`, one line in the `PAGES` array in `build.mjs`, and a block in `.pages.yml`.

## Editing the site (no code)

1. Go to app.pagescms.org and sign in with GitHub.
2. Open `rajdoraisamy-roar/thrive-candidates-site`.
3. Each page appears as its own entry. Edit text, hit save, the site rebuilds.

## Build locally

```bash
npm install
npm run build
```

Output lands in `dist/`.

## Deploy

Push to `master`. GitHub Actions builds and publishes to GitHub Pages.
