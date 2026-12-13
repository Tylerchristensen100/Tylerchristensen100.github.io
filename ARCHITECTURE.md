# Tylerchristensen100.github.io Architecture

Single-page portfolio built with React 19, Vite 7 and Tailwind CSS 4. It is a fully static site with no backend.

```
portfolio/
  src/data.js          all content: profile, projects, skills, experience, education
  src/App.jsx          page shell: skip link, Header, sections, footer
  src/components/      Header, Hero, Projects, Skills, About, Contact (presentational, driven by data.js)
  src/hooks/useTheme   light/dark theme, persisted in localStorage
  index.html           pre-paint theme script, SEO and Open Graph metadata
```

- **Content as data:** components only render what `data.js` provides, so updating projects or adding experience is a one-file change. Sections with no data (for example Experience) hide themselves.
- **Theme:** Tailwind's `dark` variant is class-based. A small inline script in `index.html` sets the class before first paint to avoid a flash, and `useTheme` toggles and persists it.
- **Accessibility:** skip link, labelled landmarks and buttons, visible focus styles, keyboard-operable mobile menu, `prefers-reduced-motion` support.
- **Images:** screenshots and the portrait are compressed WebP files imported through Vite, so they are hashed and cache-friendly.

## Build and deploy

`.github/workflows/deploy.yml` runs `npm ci` and `npm run build` in `portfolio/`, uploads `portfolio/dist` as the Pages artifact, and deploys it to GitHub Pages on every push to `master`. CodeQL scanning runs separately, and Dependabot keeps npm packages and Actions up to date.
