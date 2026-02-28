# ShadCN Template

A reusable **Next.js** template with **Tailwind CSS**, **TypeScript**, and **ShadCN** for designers learning component-based UI and styling.

## Stack

- **Next.js** (App Router)
- **Tailwind CSS**
- **TypeScript**
- **ShadCN UI** (Button, Card, Separator, Dropdown Menu, Avatar)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Where to customize (for designers)

Comments in the codebase point to where you can adjust styles:

| Area | File | What to change |
|------|------|----------------|
| **Theme (colors, radius)** | `app/globals.css` | CSS variables `:root` and `.dark` |
| **Tailwind theme** | `tailwind.config.ts` | Extended colors, fonts, spacing |
| **Side navigation** | `components/layout/side-nav.tsx` | Width, background, nav items, links |
| **Top navigation** | `components/layout/top-nav.tsx` | Height, search, user menu, avatar |
| **Main content** | `app/page.tsx` | Page layout, cards, sections |
| **ShadCN components** | `components/ui/*.tsx` | Button variants, Card styles, etc. |
| **Class merging** | `lib/utils.ts` | Use `cn()` to override component classes |

## Project structure

```
app/
  globals.css      # Theme variables (designer entry point)
  layout.tsx       # Root layout (sidebar + top bar + main)
  page.tsx         # Single main page
components/
  layout/
    side-nav.tsx   # Left sidebar
    top-nav.tsx    # Top bar with user menu
  ui/              # ShadCN components (button, card, etc.)
lib/
  utils.ts         # cn() helper for Tailwind
```

## Adding more ShadCN components

```bash
npx shadcn@latest add <component-name>
```

Example: `npx shadcn@latest add input dialog`

## Build

```bash
npm run build
npm start
```
