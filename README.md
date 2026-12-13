# texts

A small personal writing site: an `about` page, a `blog` index, and full posts at `/blog/:id`. The site has a warm off-white light theme, a matching dark theme, and a centered shimmer loader with agent-style thinking phrases on first paint.

Live at [shreyanzjain.github.io/texts](https://shreyanzjain.github.io/texts/).

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Pages

| Route | What it shows |
| --- | --- |
| `/about` | A short bio written in `src/content/about.md` |
| `/blog` | A vertical stack of lanes, one per post |
| `/blog/:id` | The full markdown body of a single post |

`/` redirects to `/about`. Unknown paths redirect there too.

## Content

All copy lives in `src/content`. Edit the markdown or the typed indexes — not the page components.

| File | Purpose |
| --- | --- |
| `about.ts` | Typed index pointing at the about markdown file and its intro section |
| `about.md` | The about page: `#` claim followed by the intro paragraph |
| `blog.ts` | Typed index of posts: `id`, `title`, `date`, and a markdown `file` path |
| `blog.md` | Blog page heading and intro |
| `posts/*.md` | One markdown body per blog post |

Paths in each index are relative to that index file. `src/lib/content.ts` resolves them with a Vite raw glob, splits each page into its claim and `##` sections, and produces short plain-text previews for the blog lanes. Markdown is rendered with `react-markdown` + `remark-gfm` + `rehype-raw`, using the site's existing Tailwind theme tokens.

To add a post: create `src/content/posts/my-post.md`, then add an entry to `blog.posts` in `src/content/blog.ts`. Its lane appears on `/blog` and its full page is served at `/blog/<id>`.

## Design and components

- Tailwind CSS v4 with shadcn/ui components in `src/components/ui`.
- UI components are added with `npx shadcn@latest add <component>`.
- The `@/*` alias points to `src/*` and is configured in both TypeScript and `vite.config.ts`.
- Theme tokens are warm beige in light mode and neutral dark in dark mode; the shimmer loader derives its colors from those tokens.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check, build to `dist/`, and generate `404.html` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with Oxlint |

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which runs `npm ci && npm run build` and deploys `dist/` with `actions/deploy-pages`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

Vite uses `base: '/texts/'`, so assets resolve at `https://shreyanzjain.github.io/texts/`. The build also emits `dist/404.html` from `index.html`; it restores deep links such as `/texts/blog/:id` that GitHub Pages would otherwise 404 on.

## Project structure

```
src/
├── components/
│   ├── app-bootstrap.tsx      # Mounts the app behind the startup loader
│   ├── app-boot-loader.tsx    # Centered shimmer loader shown on first load
│   ├── layout/app-shell.tsx   # Header, two inline links, footer
│   ├── markdown.tsx           # react-markdown renderer
│   ├── mode-toggle.tsx        # Light/dark/system theme control
│   ├── theme-provider.tsx     # Light/dark/system theme context
│   └── ui/                    # shadcn/ui components (incl. shimmer-loader)
├── content/                   # All editable site copy
│   ├── about.ts / about.md
│   ├── blog.ts / blog.md
│   └── posts/*.md
├── hooks/use-theme.ts         # Theme hook
├── lib/content.ts             # Markdown path resolution and parsing
├── lib/theme-context.ts       # Shared theme context
├── pages/about.tsx            # /about
├── pages/blog.tsx             # /blog lanes
├── pages/blog-post.tsx        # /blog/:id full post
├── App.tsx                    # Route definitions
├── index.css                  # Tailwind and shadcn theme tokens
└── main.tsx                   # App entry point
```

## License

Apache-2.0. See [LICENSE](LICENSE).
