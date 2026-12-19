# Serhii Shymko — Portfolio

Personal portfolio of a Frontend Developer: a custom-designed, interactive website showcasing my skills, tech stack and real projects.

> 🚧 **Status:** in active development. Built step by step, section by section.

**Live demo:** _coming soon_ <!-- TODO: add link after deploy -->

---

## About the project

The goal is to avoid a typical template look and build a recognizable digital product with its own character: a consistent design system, thoughtful animation and interactive elements.

The site is aimed at IT recruiters, HR specialists, technical interviewers and potential employers, and is meant to show not only *what* I built, but *how* I build.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React |
| Language | TypeScript |
| Build tool | Vite |
| Styling | SCSS (design tokens, mixins) |
| Fonts | Manrope |

## Roadmap

- [x] Project setup (Vite + React + TypeScript)
- [x] Design tokens: colors, typography, breakpoints
- [ ] Global styles and base layout
- [ ] Home / Hero section
- [ ] About Me
- [ ] Tech Stack
- [ ] Projects (real work)
- [ ] Interactive elements and animations
- [ ] Contact
- [ ] Responsive version
- [ ] SEO, performance optimization, final testing
- [ ] Deployment

## Getting started

**Requirements:** Node.js 20.19+ and npm.

```bash
# clone the repository
git clone https://github.com/SerhiyShimko/serhii-shymko-portfolio.git
cd serhii-shymko-portfolio

# install dependencies
npm install

# start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── assets/         # images, icons, fonts
├── components/
│   ├── ui/         # reusable UI elements (Button, Card, Tag, ...)
│   ├── layout/     # Header, Footer, navigation
│   └── animations/ # animation wrappers
├── sections/       # page sections (Hero, About, TechStack, Projects, Contact)
├── data/           # content as data (projects, tech stack, socials)
├── hooks/          # custom React hooks
├── styles/
│   ├── abstracts/  # colors, typography, breakpoints, mixins
│   └── base/       # fonts, reset, global styles
├── types/          # shared TypeScript types
└── utils/          # helper functions
```

### Design system

Styling is built on SCSS tokens so values are never duplicated:

- **Colors:** brand palette (Cream, Ink Black, Burnt Orange), a warm gray scale, status and semantic colors
- **Typography:** Manrope, with tokens for headings, body, captions and buttons
- **Breakpoints:** `sm` 480px, `md` 700px, `lg` 1024px with an `up()` mixin

## Contact

- GitHub: [@SerhiyShimko](https://github.com/SerhiyShimko)
- Email: _TODO_
- LinkedIn: _TODO_

## License

© 2026 Serhii Shymko. All rights reserved. <!-- TODO: choose a license or keep as is -->