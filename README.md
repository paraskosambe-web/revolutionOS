# RevolutionOS

A local-first, responsive habit tracker built with Next.js, TypeScript, Tailwind CSS, Recharts, and lucide-react. Habit records and check-ins stay in the browser's local storage; no account or backend is used.

## Run locally

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.

## Checks

- `npm test` runs the unit tests for point awards, day locking, pauses, deletion history, streaks, levels, and empty days.
- `npm run build` creates the production build.
- `npm start` serves the production build.

## Deploy

Push the project to a Git provider, import it in Vercel, and use the default Next.js build settings. No environment variables or external services are required. User data remains in each browser and does not sync across devices.

## Data

Use Settings to export or import a JSON backup. Loading sample data replaces the current workspace and labels it as sample data. Clear it from the banner to return to an empty workspace. Reset removes local data after a confirmation step.
