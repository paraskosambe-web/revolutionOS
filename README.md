<<<<<<< HEAD
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:FF8A3D,100:6D4AFF&height=220&section=header&text=RevolutionOS&fontSize=60&fontColor=ffffff&desc=Your%20next%20chapter%20starts%20with%20small%20steps&descSize=18&descAlignY=62" alt="RevolutionOS banner" width="100%" />

### ☀️ Track your habits. Learn why you slip. Earn your next adventure.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

[Features](#-features) • [Screenshots](#-screenshots) • [Points](#-how-points-work) • [Setup](#-run-locally)

</div>

---

## 🌅 About

Most habit trackers show **what** you missed. RevolutionOS also asks **why**, then turns your consistency into points that unlock a real-life Relax Day to travel and explore.

## ✨ Features

| | Feature | What it does |
|---|---|---|
| ✅ | **Daily tracking** | Mark habits done or missed, with a reason |
| 🌱 | **Your own habits** | Add, edit, pause and delete anytime |
| 📊 | **Analysis** | Completion, streaks and progress over time |
| 🔍 | **Pattern finder** | Shows where you slip, once enough data exists |
| 🏆 | **Levels & badges** | Grow from Starter to Unstoppable |
| 🖼️ | **Share card** | Download your weekly progress as a PNG |
| 🔒 | **Private** | No account; data stays in your browser |

## 📸 Screenshots

| Today | Analysis |
|---|---|
| ![Today page](docs/today.png) | ![Analysis page](docs/analysis.png) |

| Rewards | Share |
|---|---|
| ![Rewards page](docs/rewards.png) | ![Share page](docs/share.png) |

## 🎯 How points work

| Event | Result |
|---|---|
| Every active habit done in a day | **+25 points** |
| One or more habits missed | **−5 points** |
| Balance reaches 1,000 | **Relax Day unlocked** 🧭 |

| Level | Total points earned |
|---|---|
| 🌱 Starter | 0 |
| 📈 Consistent | 250 |
| 🔥 Focused | 500 |
| ✨ Unstoppable | 750 |

## 🚀 Run locally

```bash
git clone <your-repository-url>
cd <your-repository-folder>
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## 🗺️ Roadmap

- [ ] Richer UI and animations
- [ ] Cloud sync and login
- [ ] Weekly AI review

## 👨‍💻 Author

**Paras Sunil Kosambe**
[Portfolio](https://paras-kosambe.vercel.app) • [GitHub](https://github.com/paraskosambe-web)

<div align="center">

⭐ **If RevolutionOS helps you show up, give it a star!**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:6D4AFF,100:FF8A3D&height=100&section=footer" alt="" width="100%" />

</div>
=======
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
>>>>>>> 6636646 (Add Calorie tracker feature)
