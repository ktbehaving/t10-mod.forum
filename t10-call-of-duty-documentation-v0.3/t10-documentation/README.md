# T10 Documentation

A dark, responsive Next.js documentation site for Call of Duty modding research. Black Ops 6 (T10) is the primary focus, with separate coverage for other Call of Duty titles.

## Run locally

1. Install Node.js 20 or newer.
2. Extract this project.
3. Open a terminal in the project folder.
4. Run `npm install`, then `npm run dev`.
5. Open http://localhost:3000.

## Included

- Responsive dark documentation layout inspired by modern community documentation sites.
- Expandable navigation and Ctrl+K / Cmd+K search.
- Call of Duty title pages, with Black Ops 6 as the primary focus.
- Modding workflow, versioning, GSC/Lua research, file formats, tool categories, and troubleshooting.
- Evidence labels and contribution guidance to distinguish verified information from research topics.

## Content standards

Technical details must be tied to a specific title, platform, build, and tool version. Community reports should be labelled as such. Do not assume that tools, scripts, formats, or instructions transfer between Call of Duty titles.

## Edit documentation

Edit the `pages` array in `components/DocsShell.tsx`. Each entry contains an id, title, navigation group, description, and body lines. Add a new object to create a page.

## Deployment

Connect the repository to Vercel and use the Next.js framework defaults.
