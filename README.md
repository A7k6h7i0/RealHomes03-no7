# RealHomes - Real Estate Website

A pixel-faithful recreation of the **RealHomes Modern** WordPress theme demo, built with Next.js, React, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4**
- **Framer Motion** (scroll animations, page transitions, hover effects)
- **Lucide React** (icons)

## Design

Matches the RealHomes Modern demo including:

- Primary orange accent (`#ec894d`)
- Rubik + Open Sans typography
- Property cards with image zoom hover
- Hero search form overlay
- Featured / Hot / Trendy badges
- Section spacing and layout (1170px container)
- Sticky transparent-to-white header

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with all demo sections |
| `/properties` | Property grid with filters |
| `/properties/[slug]` | Single property detail |
| `/agents` | Agent listing |
| `/agents/[slug]` | Agent profile |
| `/news` | Blog listing |
| `/news/[slug]` | Blog post detail |
| `/about` | About page |
| `/contact` | Contact form |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Reference

Inspired by [RealHomes on ThemeForest](https://themeforest.net/item/real-homes-wordpress-real-estate-theme/5373914) and the [Modern Demo](https://modern.realhomes.io/).
