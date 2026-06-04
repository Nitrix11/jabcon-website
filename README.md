# JABCON Timber & Construction Website

A full React + Vite + TypeScript + Tailwind CSS website.

## Setup in Termux

```bash
# 1. Extract the zip
unzip jabcon-website.zip
cd jabcon-website

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# Visit http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
jabcon-website/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── assets/          ← all images & logo
    ├── components/
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── WhatsAppButton.tsx
    │   ├── Reveal.tsx
    │   └── AnimatedCounter.tsx
    └── pages/
        ├── Home.tsx
        ├── About.tsx
        ├── Services.tsx
        ├── Projects.tsx
        └── Contact.tsx
```

## Pages
- `/` — Home (hero, about, services, projects, process, testimonials, CTA)
- `/about` — About Us (story, mission, values, timeline, stats)
- `/services` — Services (9 service cards with bullet points)
- `/projects` — Portfolio (filterable grid of 10 projects)
- `/contact` — Contact (cards, WhatsApp quote form, map, FAQ)
