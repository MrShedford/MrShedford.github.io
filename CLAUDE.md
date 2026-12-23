# Personal site

React 19 + TypeScript + Vite. See `README.md` for the content formats and how the pieces fit together.

## Publishing

- Every push to `main` deploys the live site. Ask before committing or pushing.
- This repo is public: keep private details out of code, content and commit messages.

## Commands

- Node 24+ comes from nvm. If `node` isn't found, run `. ~/.nvm/nvm.sh` first.
- Before committing: `npm run lint`, `npm test` and `npm run build`.
- Restart `npm run dev` after changing `scripts/content.ts`; a running server keeps using the old version.

## Content and naming

- Posts are in `content/blog`, reviews in `content/reviews`. These were once called "ramblings" and "raving", and some code still uses those names (`RamblingPage`, `ravingSchema`).
- Keep the `/ramblings` and `/raving` redirects in `src/router.tsx` so old links work.
- A content file's name is its URL, so renaming one breaks links to it.
- When adding or changing a content field, update all of: `src/content/schema.ts`, `src/content/types.ts` and `scripts/content.ts` where needed, `public/admin/config.yml` (the editor form), and the README.
- `public/data`, `public/img` and `dist` are generated. Don't edit them.

## Design

- Calm, single-column and text-led, with forest green accents. Not photo-first, and no navy/orange.
- Use the colour variables in `src/styles/main.scss`, and check both light and dark themes.
- For visual changes, check contrast (4.5:1 for text), keyboard focus, and narrow screens down to 320px.
