Clicker is a tiny [Next.js](https://nextjs.org) app that lets you increment a counter and persists the value in your browser via localStorage. It was bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

Now includes achievements and levels shown on the homepage.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The homepage renders a small client app that shows your count and an achievements grid. Edit `src/components/ClickerWithAchievements.tsx`, `src/components/AchievementsPanel.tsx`, or `src/lib/achievements.ts` to customize behavior and thresholds.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Scripts

- `npm run dev` - Start the dev server on http://localhost:3000
- `npm run build` - Create a production build
- `npm run start` - Start the production server (after build)
- `npm run lint` - Run ESLint

## Achievements & Levels

- Achievements are defined in `src/lib/achievements.ts` with thresholds, names, and icons.
- Your current level is the number of achievements unlocked.
- Progress bars indicate how close you are to the next unlock.

## Deploy

You can deploy anywhere that supports Next.js (Vercel, Docker, custom Node server). For the quickest path, connect this repo to Vercel and deploy the `main` branch.
