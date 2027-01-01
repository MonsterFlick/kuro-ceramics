# Kuro — Architectural Stoneware & Kiln Studio

An editorial showcase website for **Kuro**, a fictional Kyoto × Copenhagen artisan ceramics studio crafting small-batch wood-ash glazed stoneware.

Built with **Vite + React + Tailwind CSS**, featuring smooth inertia scrolling (**Lenis**), scroll-triggered choreography (**GSAP ScrollTrigger**), custom studio imagery, and an interactive edition archive modal.

## Preview

### Desktop Hero
![Kuro Desktop Hero](./docs/desktop-hero.png)

### Full Page Scroll
![Kuro Full Page](./docs/desktop-full.png)

### Mobile View
![Kuro Mobile Preview](./docs/mobile-preview.png)

## Features
- **Smooth Scrolling & Motion:** Lenis inertia scrolling paired with GSAP ScrollTrigger — masked hero line reveals, blueprint SVG path drawing, parallax depth layers, word-by-word scrubbed manifesto opacity, animated KPI counters, and section scroll progress indicator.
- **Reduced Motion Support:** Respects `prefers-reduced-motion` preferences automatically.
- **Interactive Editions Modal:** Click any ceramic edition card to inspect glaze chemistry, firing temperature, and dimensions.
- **Original Custom Visuals:** Cohesive generated studio photography matched to the bone-stone (`#EAE8DF`) and deep-espresso (`#2C1514`) palette.
- **GitHub Pages Ready:** Includes a ready-to-run workflow at `.github/workflows/deploy.yml`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
