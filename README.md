# Kantong - Catat Cepat, Gak Pake Mikir

Kantong is a lightning-fast, offline-first personal finance tracker designed specifically for Indonesian students.

## Features
- **Blazing Fast Entry**: Log income or expenses in under 5 seconds with quick-select categories.
- **Local First**: All data is stored instantly in your browser's `localStorage`. No accounts, no loading spinners, no tracking.
- **Smart Budgets**: Set monthly limits per category and track your progress visually.
- **Visual Insights**: See exactly where your money goes with clear pie charts.
- **Installable (PWA)**: Works perfectly offline. Add it to your home screen like a native app.

## Tech Stack
- **Framework**: React + Vite
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Phosphor Icons
- **PWA**: vite-plugin-pwa

## Local Development
```bash
npm install
npm run dev
```

## Deployment (Vercel / Netlify)
Kantong is a pure static frontend application. It can be deployed to any static host for free.
1. Push this repository to GitHub.
2. Connect the repository to Vercel or Netlify.
3. The build command is `npm run build`.
4. The output directory is `dist`.
