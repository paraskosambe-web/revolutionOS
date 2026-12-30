<div align="center">

# ☀️ RevolutionOS

### Make room for what matters.

A Sunrise-themed habit tracker and food journal that helps you build routines, reflect on what gets in the way, and celebrate your progress.

[**Open RevolutionOS**](https://revolutionos.vercel.app) · [Features](#features) · [Points](#how-points-work) · [Run locally](#run-locally)

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tests](https://img.shields.io/badge/tests-Vitest-6E9F18?logo=vitest&logoColor=white)

</div>

---

## About

RevolutionOS is a local-first, responsive habit tracker. Check in each day, add context when a habit gets missed, and use your history to notice patterns. Your progress earns points toward a Relax Day you can use to plan a real-world break or adventure.

## Features

- **Today:** mark active habits done or missed, add a reason or private note, and see daily progress.
- **Habit management:** create, edit, pause, resume, and delete habits while keeping past history.
- **Analysis:** review completion, streaks, weekly progress, and missed-habit patterns as your history grows.
- **Rewards:** earn levels and badges, then claim a Relax Day when your balance reaches 1,000 points.
- **Calories:** search Maharashtrian foods, filter by category and veg or egg, and log multiple foods across Breakfast, Lunch, Snacks, and Dinner.
- **Your foods and meals:** create your own foods, save meal combinations, and reuse them later.
- **Nutrition summary:** view daily calories and protein, an optional personal calorie target, and a weekly chart. Days without a log are shown as no data.
- **Backups:** export and import your data as JSON. Older RevolutionOS backups remain supported.
- **Responsive design:** works on phones, tablets, and desktop screens, with reduced-motion support.

Nutrition values come from `src/data/maharashtrian_foods.json` and are per serving. Foods marked `Estimate` are labeled in the app. Nutrition data is credited to the Indian Nutrient Databank (INDB). Calorie tracking has no warnings, penalties, or effect on habit points.

## How points work

| Check-in result | Points |
| --- | ---: |
| All active habits completed for the day | +25 |
| Completed day with one or more habits missed | −5 |
| Claim a Relax Day | −1,000 |

Levels are based on points earned over time: Starter (0), Consistent (250), Focused (500), and Unstoppable (750). Spending points does not lower your level.

## Privacy and data

Habit, check-in, and calorie data is stored in the browser's `localStorage`. There is no account or app backend, and data does not sync between devices. Use **Settings → Export data** to keep a backup, or import a previous export there. **Reset all data** clears the saved workspace from that browser.

## Run locally

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/paraskosambe-web/RevolutionOS.git
cd RevolutionOS
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm test` | Run the Vitest suite for habits, points, calorie totals, and storage compatibility. |
| `npm run build` | Create the optimized production build. |
| `npm start` | Serve the production build locally. |

## Built with

Next.js, React, TypeScript, Tailwind CSS, Recharts, Motion, and lucide-react.

## Deploy

The app is deployed on [Vercel](https://revolutionos.vercel.app). To deploy your own copy, import this repository into Vercel and use the default Next.js settings. No environment variables are required. Since data lives in each browser, deploying the app does not add cloud sync.

## Author

**Paras Sunil Kosambe** · [Portfolio](https://paras-kosambe.vercel.app) · [GitHub](https://github.com/paraskosambe-web)
