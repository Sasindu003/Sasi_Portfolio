# Sasindu Akalanka — Portfolio

A dark editorial portfolio built with **Next.js (App Router)** and **Tailwind CSS**, inspired by high-contrast architectural studio aesthetics (`#000000` canvas, `#700c18` crimson & `#ff5900` orange-coral accents, 4-corner bracket frames, blur-to-sharp text reveals, and rolling counters) and populated from your resume.

## Getting Started

1. **Install Node.js LTS** (18.18+ or 20+):
   - Download from [nodejs.org](https://nodejs.org/), or run:
     ```powershell
     winget install OpenJS.NodeJS.LTS
     ```
   - Restart your terminal after installing.

2. **Install dependencies and run locally:**
   ```powershell
   npm install
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization Notes

- **LinkedIn & GitHub URLs**: Update `linkedinUrl` and `githubUrl` in [`src/data/portfolio.ts`](src/data/portfolio.ts) with your exact profile links.
- **Hero Visual**: Swap [`public/images/hero-crimson.svg`](public/images/hero-crimson.svg) with your own photo (e.g., update the `src` in [`src/components/Hero.tsx`](src/components/Hero.tsx) and [`src/components/Navbar.tsx`](src/components/Navbar.tsx)).
