# 180 the Store, homepage concept

Pitch mockup for Denise Williamson. Next 14 + Tailwind, token-driven per
docs/DESIGN-AND-BUILD-ENGINE.md. Tokens live in `tailwind.config.ts` + `app/globals.css`.
Swapping the "Now at 180" residency is a content edit in `components/sections.tsx`
(the `residency` object and three images), which is the live demo for the call.

## Run it locally (explicit steps)

1. Open Terminal.
2. `cd /Users/robo/Downloads/BaderSite/clients/180-the-store/mockup`
3. `npm install`
4. `npm run dev`
5. Open http://localhost:3000 in Chrome.

## Deploy to GitHub Pages (explicit steps)

Static export is configured (next.config.mjs). The site publishes to
https://<your-github-username>.github.io/one-eighty-concept/

1. `cd /Users/robo/Downloads/BaderSite/clients/180-the-store/mockup`
2. `brew install gh` (skip if installed)
3. `gh auth login` (GitHub.com, HTTPS, login via browser)
4. `git init && git add -A && git commit -m "180 homepage concept"`
5. `gh repo create one-eighty-concept --public --source=. --push`
6. `NEXT_PUBLIC_BASE_PATH=/one-eighty-concept npm run build`
7. `npx gh-pages -d out --nojekyll`
8. `gh api repos/{owner}/one-eighty-concept/pages -X POST -F "source[branch]=gh-pages" -F "source[path]=/"` (if this errors saying Pages already exists, that is fine)
9. Wait ~2 minutes, then open the URL and hard-refresh.
10. Paste the URL into FOLLOWUP-EMAIL-2026-07-06.md where marked.
