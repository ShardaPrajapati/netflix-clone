# astutebuilds

A production-quality, cinema-themed streaming platform UI — built as an **original design**
inspired by the genre conventions of modern streaming apps (hero banner, hover-expand rows,
Top 10 rail, profile switcher, search, My List), rather than a copy of any single existing
product's visuals. All poster/backdrop imagery is royalty-free placeholder art from
[Picsum Photos](https://picsum.photos); nothing here is copyrighted content.

## Design language

- **Palette:** near-black ink background (`#0A0A0C`) with a projector-bulb gold accent
  (`#E7B24B`) and a velvet-curtain red reserved for badges (`#C1443B`).
- **Type:** Big Shoulders Display (condensed poster headlines) + Inter (body) + IBM Plex Mono
  (metadata/timecodes).
- **Signature motif:** a film-perforation "sprocket hole" divider and a projector-light sweep
  on card hover.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · React Router · Lucide React ·
Swiper.js · react-intersection-observer · react-lazy-load-image-component · ESLint · Prettier

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

Other scripts:

```bash
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## Project structure

```
src/
  components/
    layout/     Navbar, Footer, MainLayout, ProfileMenu, NavSearch
    home/       HeroBanner, MovieRow (Swiper-based carousel)
    cards/      TitleCard
    modals/     TrailerModal
    ui/         Skeleton loaders, LoadingScreen
  pages/        HomePage, BrowsePage, SearchPage, MyListPage, ProfileSelectPage, NotFoundPage
  hooks/        useDebouncedValue, useScrolled, useTitleModal
  context/      MyListContext (favorites), ProfileContext (active profile)
  services/     titleService.ts — simulated async data layer
  constants/    titles.json (movie data), app.ts, nav/genre/profile config
  types/        shared TypeScript interfaces
  styles/       global Tailwind layer + custom CSS (film-perforation divider, focus rings)
```

## Features implemented

- Sticky navbar that blurs on scroll, with active-link highlighting and a mobile drawer
- Hero banner with parallax backdrop, gradient overlays, and Play/More Info/My List CTAs
- Hover-expand title cards with quick actions (play, add to list, info) and a light-sweep effect
- Continue Watching (progress bars), Top 10 (ranked numerals), Trending, New Releases,
  genre rows, and a Popular rail — all Swiper-powered carousels with custom arrow controls
- Full-text/genre search with debounced input and empty/no-results states
- My List with persistent-for-session favorites via React Context
- Profile selection gate, trailer/details modal (focus-trapped, Escape-to-close), 404 page
- Skeleton loaders for rows, grids, and posters while data "loads"

## Accessibility

Semantic landmarks, a skip-to-content link, visible focus rings on every interactive element,
ARIA labels/roles on icon-only buttons and toggles, `prefers-reduced-motion` support that
strips non-essential animation, and keyboard support (Escape closes menus/modals, full tab
order through cards and controls).

## Responsiveness

Tailwind breakpoints from `xs` (420px) through a `3xl` (1920px) ultra-wide tier. No fixed
widths outside of card carousels (which scroll); grids collapse from 5 → 4 → 3 → 2 columns
down to mobile.

---

## Uploading this project to GitHub

1. **Create a new repository** on [github.com/new](https://github.com/new) — name it
   `astutebuilds` (or anything you like), leave it empty (no README/license), and copy the
   repository URL it gives you (e.g. `https://github.com/your-username/astutebuilds.git`).

2. **From inside the project folder**, initialize git and make your first commit:

   ```bash
   cd astutebuilds
   git init
   git add .
   git commit -m "Initial commit: astutebuilds streaming UI"
   ```

3. **Connect it to GitHub and push:**

   ```bash
   git branch -M main
   git remote add origin https://github.com/your-username/astutebuilds.git
   git push -u origin main
   ```

   (`.gitignore` already excludes `node_modules` and `dist`, so your repo stays clean.)

4. **Anyone cloning it later** just runs `npm install` then `npm run dev` — no manual fixes
   needed.

### Optional: deploy it live

- **Vercel:** [vercel.com/new](https://vercel.com/new) → import the GitHub repo → it
  auto-detects Vite and deploys on every push.
- **Netlify:** [app.netlify.com](https://app.netlify.com) → "Add new site" → import from
  GitHub → build command `npm run build`, publish directory `dist`.
