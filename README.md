# BOTLEAGUE

Frontend landing page for **BOTLEAGUE** — India's Ultimate Robotics Arena. A dark, high-energy marketing site built from the Figma assignment design. Frontend only; no backend or API integration yet.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Fonts | [Orbitron](https://fonts.google.com/specimen/Orbitron) (headlines), [Inter](https://fonts.google.com/specimen/Inter) (body) |

## Getting started

**Prerequisites:** Node.js 18+ and npm

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Page sections

The site is a single-page layout composed of these sections (top to bottom):

1. **Header** — logo, navigation, Login, Register Now
2. **Hero** — full-bleed arena background, headline, CTAs
3. **Competitions & Events** — Live Now bracket, Upcoming events, Past Results
4. **Your Path to the League** — 4-step journey timeline
5. **What is Botleague?** — value props + blueprint diagram
6. **Categories** — Mini Makers, Junior Innovators, Young Engineers, Robo Minds
7. **Competition Disciplines** — 2×3 image grid
8. **The League Advantage** — benefits list + leaderboard panel
9. **Join the Ecosystem** — three signup forms (Arena, Volunteer, Community)
10. **Sponsors** — partner logo grid (text placeholders)
11. **Footer** — about, links, social icons

## Project structure

```
botmakers/
├── public/                 # Static files served as-is
├── src/
│   ├── assets/             # Images and static media (see src/assets/README.md)
│   ├── components/
│   │   ├── ui/             # Shared UI (Button, SectionHeading)
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   └── …               # One component per page section
│   ├── App.jsx             # Page composition
│   ├── index.css           # Tailwind import + design tokens
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

## Design tokens

Defined in `src/index.css` under `@theme`:

| Token | Value | Usage |
| --- | --- | --- |
| `bot-red` | `#e21b2e` | Primary buttons, accents |
| `bot-red-hover` | `#c41828` | Button hover |
| `bot-card` | `#1a1a1a` | Card backgrounds |
| `bot-card-border` | `#2a2a2a` | Borders |
| `bot-muted` | `#9ca3af` | Secondary text |
| `font-display` | Orbitron | Section titles, headlines |
| `font-body` | Inter | Body copy |

Use Tailwind classes such as `bg-bot-red`, `text-bot-muted`, and `font-display`.

## Assets

| Asset | Status |
| --- | --- |
| Hero background (`src/assets/bg.png`) | Local Figma export — combat arena photo |
| Logo / icon (`src/assets/hero.png`) | Local export — not yet wired into Header |
| Discipline card images | Unsplash placeholders |
| Sponsor logos | Text placeholders |

See [`src/assets/README.md`](src/assets/README.md) for file details and how to import images in Vite.

## Current scope

**Included**

- Responsive layout with mobile-friendly grid stacking
- Reusable `Button` and `SectionHeading` components
- Static UI for all Figma sections
- Client-side form markup (no submission handler)

**Not included (yet)**

- Backend / API
- Routing or auth
- Mobile hamburger menu
- Real sponsor logo images
- Form validation or submission

## License

Private assignment project.
