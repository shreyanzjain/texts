# AGENTS.md

## Component Installation

- Always use `npx shadcn` for adding or managing UI components (for example, `npx shadcn add <component>`).
- Even when pulling from other/third-party component registries, use `npx shadcn` exclusively (for example, via registry namespaces configured in `components.json` or registry URLs/flags supported by the `shadcn` CLI). Do not install components using alternative CLIs or by manually copying component source files.

## Code Comments

- Always use Doxygen-style block comments (`/** ... */`) instead of single-line comments (`// ...`) everywhere in the codebase.

## Project Commands

- `npm run dev` — Start the Vite development server.
- `npm run build` — Type-check with `tsc -b` and build with `vite build`.
- `npm run lint` — Run `oxlint`.
