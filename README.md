# texts

A responsive starter built with Vite 8, React 19, TypeScript, Tailwind CSS v4, and shadcn/ui. Lowercase routes `/about`, `/blog`, and `/blog/:id`, a minimal shared layout, a warm off-white palette, and light/dark/system themes.

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which runs `npm ci && npm run build` and deploys `dist/` with `actions/deploy-pages`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

Vite is configured with `base: '/texts/'`, so the site is served at `https://shreyanzjain.github.io/texts/`. The build step also emits `dist/404.html` from `index.html`; it restores deep links like `/texts/blog/:id` that GitHub Pages would otherwise 404 on.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with Oxlint |

## Adding components

```bash
npx shadcn@latest add <component>
```

Components are generated in `src/components/ui`. The `@/*` import alias points to `src/*` and is configured in both TypeScript and `vite.config.ts`.

## Content

All site copy lives in `src/content`. Edit the markdown files, not the page components.

| File | Purpose |
| --- | --- |
| `about.ts` | Typed index linking the claim, description, technologies, and CSV todo |
| `about.md` | The whole about page: `#` claim, `##` sections, lists, and `<p class='csv'>` todo |
| `blog.ts` | Typed index of posts: `id`, `title`, `date`, and a relative `file` path |
| `blog.md` | Blog page heading and intro |
| `posts/*.md` | One markdown body per blog post |

Paths in each index are relative to that index file. `src/lib/content.ts` resolves them with a Vite raw glob and splits each page into its claim and `##` sections. Markdown is rendered with `react-markdown` + `remark-gfm` + `rehype-raw`, so headings, lists, task checks, inline code, fenced code blocks, and `<p class='csv'>` all use the existing design tokens.

To add a post: create `src/content/posts/my-post.md`, then add an entry to `blog.posts` in `src/content/blog.ts`. The blog page renders a horizontal swim lane of posts; clicking one opens the full post at `/blog/:id`.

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
├── lib/content.ts             # Resolves markdown paths and splits sections
├── lib/theme-context.ts       # Shared theme context
├── pages/about.tsx            # /about
├── pages/blog.tsx             # /blog swim lane
├── pages/blog-post.tsx        # /blog/:id full post
├── App.tsx                    # Route definitions
├── index.css                  # Tailwind and shadcn theme tokens
└── main.tsx                   # App entry point
```
