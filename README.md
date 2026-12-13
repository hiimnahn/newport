# Nhân. — Personal Portfolio (`imnahn.is-a.dev`)

Personal portfolio of **Chu Thành Nhân (imnahn)** — Game Developer, Software Engineer & UI/UX Designer.
Designed in sync with [imnahn.io.vn](https://imnahn.io.vn/) following the **Warm Editorial Personal Site** design system in [`DESIGN.md`](./DESIGN.md).

## Tech Stack

- **Framework:** [Astro 5](https://astro.build/) (`output: 'static'`, `trailingSlash: 'always'`)
- **Language:** TypeScript (`strict`), HTML5, CSS3
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom warm dark/light CSS tokens
- **SEO:** `@astrojs/sitemap`, canonical URLs, Open Graph, Schema.org JSON-LD
- **Runtime & Deploy:** Node.js 22 (`.nvmrc`) + Cloudflare Pages (`npm run build` -> `dist`)

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run check` | Run `astro check` TypeScript & template diagnostics |
| `npm run build` | Run `astro check && astro build` to `./dist/` |
| `npm run preview` | Preview production build locally |
