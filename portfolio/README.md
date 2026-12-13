# Portfolio

Personal portfolio site: React 19, Vite 7, Tailwind CSS 4. Single page, light/dark theme, no runtime dependencies beyond React and react-icons.

## Develop

```bash
cd portfolio
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs portfolio/dist
```

## Edit content

All content is in `src/data.js` (profile, projects, skills, experience, education).

- Add a resume: put `resume.pdf` in `public/` and set `profile.resume` to `"/resume.pdf"`.
- Add experience: fill the `experience` array. The section shows once it has entries.

## Deploy

`.github/workflows/deploy.yml` builds `portfolio/` and publishes `portfolio/dist` to GitHub Pages on every push to `master`. In the repo settings, Pages source must be **GitHub Actions**.
