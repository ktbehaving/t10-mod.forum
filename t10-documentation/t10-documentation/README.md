# T10 Documentation

A dark, responsive Next.js documentation site for a community technical reference covering the T10 / Black Ops 6 engine context and file formats. The interface uses a familiar modern game-mod documentation layout, with a persistent left navigation, compact top bar, searchable pages, and responsive mobile navigation.

## Run locally

1. Install Node.js 20 or newer.
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open http://localhost:3000

## Current starter features

- Responsive dark documentation layout
- Expandable left navigation inspired by modern community mod documentation sites
- Compact top navigation and searchable page overlay
- `Ctrl+K` / `⌘K` keyboard shortcut for search
- Responsive mobile drawer navigation
- Article pages and Markdown-like content rendering
- Technical reference page placeholders
- Contribution guidance
- Mobile navigation

## Add your documentation

Edit `components/DocsShell.tsx`. The `pages` array contains the page title, navigation group, summary, and body lines. Add a new object to create a page, or update the placeholder content with verified material.

For larger documentation sets, the next iteration should move content into MDX files and add Fumadocs or another dedicated docs engine.

## Deployment

This starter can be deployed to Vercel or another Next.js-compatible host. Connect the repository, set the framework to Next.js, and deploy. Add `t10.dev` in your hosting provider's domain settings, then update the domain's DNS records exactly as the provider instructs.

Domain availability and registration are separate from this source code.
