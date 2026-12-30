# Kedar's Website

Live site: [kedar-ghadyalji-portfolio.vercel.app](https://kedar-ghadyalji-portfolio.vercel.app/)

Welcome to my website! This project showcases my portfolio, projects, and more.

## Built With

- **Vite** – fast dev server and bundler.
- **React** – UI library.
- **Framer Motion** – animation library for React.
- **Vercel function** (`api/contact.js`) – forwards contact form messages to Discord.
- **TailwindCSS** – utility-first CSS framework.

## Run locally

```bash
npm install
cp .env.example .env   # then add your Discord webhook URL
npm run dev
```

Other scripts: `npm run lint`, `npm run build`, `npm run preview`.

## Project structure

```
src/
  data/         <- single source of truth for content (edit these)
    projects.js     all projects + per-view flags
    homeShowcase.js the career list
    siteConfig.js   nav links, social links, per-page backgrounds
  components/   reusable UI (Navbar, Footer, ProjectCard, ...)
  pages/        one file per route (Home, About, Experience, Projects, Contact, 404)
  assets/       images, video, audio
```

### Adding a project

Add **one object** to the `projects` array in [src/data/projects.js](src/data/projects.js)
and add `featured: true` to show it on the home page too. For a screenshot, put an image
named after the project's `image` key into `src/assets/Projects/`.

### Adding a page

Add a `<Route>` in [src/App.jsx](src/App.jsx) and one entry to `pageConfig` in
[src/data/siteConfig.js](src/data/siteConfig.js) (background + overlay). Add it to `navLinks`
in the same file to show it in the navbar.

## Deployment

Vercel builds and deploys on every push to `main`. Set `DISCORD_WEBHOOK_URL` in the
Vercel project settings.

## License

Copyright (c) 2026 Kedar Ghadyalji. All rights reserved. You are welcome to read the
code, but not to copy or reuse it without permission. See [LICENSE](LICENSE).
