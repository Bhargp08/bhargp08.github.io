# bhargp08.github.io

Portfolio site: Astro, static output, TypeScript, plain CSS.

Live at https://bhargp08.github.io. Pushes and merges to `main` deploy automatically.

## Run it

Needs Node 24 (`nvm use`).

```bash
npm install
npm run dev          # local preview with live reload
npm test             # type check, build, then copy, privacy, layout and behavior checks
npm run lighthouse   # mobile scores, after a build
```

The tests use the Google Chrome already installed on this computer.

## Edit content

| To change | Edit |
|---|---|
| A project | `src/content/projects/<key>.md` |
| Add a project | one new `.md` file and one image in `src/assets/images` or `src/assets/drawings` |
| Name, hero, Experience, links, email, contact | `src/data/profile.ts` |
| NASA box, certificates, education, skills | `src/data/background.ts` |
| Research page | `src/data/research.ts` |
| Robotics page | `src/data/robotics.ts` |
| Resume | replace `public/resume.pdf`, then run `npm run resume` (macOS) |
| Colors and fonts | `src/styles/tokens.css` |

In a project file, `featured: true` puts it in the home page's top row, and `order` sets its place.
The site does not update itself when a project repository changes.
The tests in `tests/site.test.mjs` hold the approved copy, so update them when the copy changes.

## Rules

- No home address anywhere. No phone number in the public resume (decided 2027-01-01), pages, source files or commit messages.
- Earlier versions of the resume PDF had the number, so it stays in Git history unless that history is rewritten.
- Never invent facts. No em dashes in site copy.
- World Trade Factory work stays high level and results are described as simulated.

## Before each publish

- [ ] Written company approval for the robotics text **and every robotics line in `public/resume.pdf`**
- [ ] `npm test` passes
- [ ] LinkedIn link opened by hand (it blocks automated checks)
- [ ] Every repository link is public

## Publish

1. Finish the checks above.
2. Commit and push to `main`, or merge a pull request into `main`.
3. **Deploy to GitHub Pages** runs on its own. You can also run it by hand from Actions.

Guide: https://docs.astro.build/en/guides/deploy/github

## Still missing

- `[PLACEHOLDER: og image]` 1200x630 social share image
- `[PLACEHOLDER: favicon]`
- `[PLACEHOLDER: custom domain, or keep bhargp08.github.io]` (if set, change `site` in `astro.config.mjs` and `public/robots.txt`)

Fonts: Familjen Grotesk and Atkinson Hyperlegible Next.
