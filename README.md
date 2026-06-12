# Hramada

**Building the infrastructure of solidarity.**

A landing page for Foundation Hramada — uniting Belarusian progressive and social-democratic initiatives into a sustainable global network.

## Stack

- **Framework:** [Astro](https://astro.build) 5
- **UI:** [React](https://react.dev) 19 + [Framer Motion](https://www.framer.com/motion/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com) v4 + PostCSS
- **Fonts:** Inter (sans), JetBrains Mono (code)
- **Animation:** HTML5 Canvas particle network with mouse interaction

## Languages

| Code | Language    |
|------|-------------|
| en   | English     |
| be   | Belarusian  |
| pl   | Polish      |
| ru   | Russian     |
| fr   | French      |
| es   | Spanish     |
| de   | German      |

## Getting Started

```bash
npm install
npm run dev       # → http://localhost:4321
npm run build     # → dist/
npm run preview   # preview production build
```

## Design

**Grounded Generative Tech-Minimalism.** Light surface (#F2EFE9), warm terracotta and teal accents, grain texture overlay, blueprint grid substrate. Interactive network visualization animates in the background with bezier-curved connection lines and drifting nodes.

## Project Structure

```
src/
├── components/    # React components (Hero, Network, Navbar, CTA, etc.)
├── i18n/          # Translation files and context provider (7 languages)
├── layouts/       # Astro layout shell
├── lib/           # Utilities (cn helper)
├── pages/         # Astro page entries
└── styles/        # Global CSS, Tailwind theme tokens
```

## Domain

**[https://hramada.eu](https://hramada.eu)**
