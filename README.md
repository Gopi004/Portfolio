# Gopi — Portfolio (React + Vite)

## Structure
```
src/
  main.jsx          entry point
  App.jsx           composes all sections
  data.js           ← edit this to personalize content (projects, skills, timeline, contact)
  index.css         all styles
  components/
    Nav.jsx
    Hero.jsx
    Terminal.jsx     typing-animation terminal in the hero
    About.jsx
    Skills.jsx
    Projects.jsx
    Experience.jsx
    Contact.jsx
    Footer.jsx
    Reveal.jsx       scroll-reveal wrapper
  hooks/
    useReveal.js
```

## Run locally (VS Code terminal)

1. Install [Node.js](https://nodejs.org) (LTS) if you don't have it — check with `node -v`.
2. Open this folder in VS Code, then open the terminal (`` Ctrl+` ``).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open the printed URL (usually **http://localhost:5173**). It hot-reloads as you edit files.

## Build for deployment
```bash
npm run build
```
This outputs a production-ready `dist/` folder you can deploy to Vercel, Netlify, GitHub Pages, etc.

## Personalizing
Almost everything you'd want to change lives in `src/data.js` (projects, skills, timeline, email/GitHub/LinkedIn) — no need to touch component files for basic edits.
