export type Status = 'done' | 'missed';
export type Reason = 'Forgot' | 'Too tired' | 'No time' | 'Got distracted' | 'Didn’t feel like it' | 'Other' | 'No reason given';
export type Habit = { id: string; name: string; description: string; createdAt: string; pauses: { start: string; end?: string }[]; deletedAt?: string };
export type Entry = { date: string; habitId: string; status: Status; reason?: Reason; note?: string };
export type Profile = { claimed: string[]; badges: string[] };
<<<<<<< HEAD
export type State = { habits: Habit[]; entries: Entry[]; profile: Profile; sample: boolean };
export const emptyState = (): State => ({ habits: [], entries: [], profile: { claimed: [], badges: [] }, sample: false });
=======
export type FoodType = 'veg' | 'egg';
export type FoodSnapshot = { foodId: string | number; name: string; category: string; type: FoodType; serving: string; kcal: number; protein_g: number; source: string };
export type CalorieFood = Omit<FoodSnapshot, 'foodId'> & { id: string };
export type LoggedFood = FoodSnapshot & { logId: string; date: string; meal: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner'; servings: number };
export type SavedMeal = { id: string; name: string; meal: LoggedFood['meal']; items: Array<FoodSnapshot & { servings: number }> };
export type CaloriesState = { logs: LoggedFood[]; customFoods: CalorieFood[]; savedMeals: SavedMeal[]; dailyTarget?: number };
export type State = { habits: Habit[]; entries: Entry[]; profile: Profile; sample: boolean; calories: CaloriesState };
export const emptyCalories = (): CaloriesState => ({ logs: [], customFoods: [], savedMeals: [] });
export const emptyState = (): State => ({ habits: [], entries: [], profile: { claimed: [], badges: [] }, sample: false, calories: emptyCalories() });
>>>>>>> 6636646 (Add Calorie tracker feature)
export const localDate = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export const addDays = (date: string, amount: number) => { const d = new Date(`${date}T12:00:00`); d.setDate(d.getDate() + amount); return localDate(d); };
export const activeOn = (habit: Habit, date: string) => date >= habit.createdAt.slice(0, 10) && (!habit.deletedAt || date < habit.deletedAt.slice(0, 10)) && !habit.pauses.some(p => date >= p.start && (!p.end || date <= p.end));
export const entryFor = (state: State, habitId: string, date: string) => state.entries.find(e => e.habitId === habitId && e.date === date);
export function lockedStatus(state: State, habit: Habit, date: string, today = localDate()): Entry | undefined {
  const saved = entryFor(state, habit.id, date); if (saved) return saved;
  if (date <= addDays(today, -2) && activeOn(habit, date)) return { date, habitId: habit.id, status: 'missed', reason: 'No reason given' };
  return undefined;
}
export function daily(state: State, date: string, today = localDate()) {
  const habits = state.habits.filter(h => activeOn(h, date));
  if (!habits.length) return { habits, done: 0, missed: 0, pending: 0, points: 0, perfect: false };
  let done = 0, missed = 0, pending = 0;
  for (const h of habits) { const e = lockedStatus(state, h, date, today); if (e?.status === 'done') done++; else if (e?.status === 'missed') missed++; else pending++; }
  const complete = done + missed === habits.length;
  return { habits, done, missed, pending, points: complete && done === habits.length ? 25 : complete && missed > 0 ? -5 : 0, perfect: complete && done === habits.length };
}
export function completionFor(state: State, dates: string[], today = localDate()): number | null {
  let possible = 0, done = 0;
  for (const date of dates) { const result = daily(state, date, today); if (result.habits.length === 0) continue; possible += result.habits.length; done += result.done; }
  return possible ? Math.round(done / possible * 100) : null;
}
<<<<<<< HEAD
=======
export function calorieTotals(items: Pick<LoggedFood, 'kcal' | 'protein_g' | 'servings'>[]) {
  return items.reduce((sum, item) => ({ kcal: sum.kcal + item.kcal * item.servings, protein_g: sum.protein_g + item.protein_g * item.servings }), { kcal: 0, protein_g: 0 });
}
export function calorieTotalsForDate(items: LoggedFood[], date: string) { return calorieTotals(items.filter(item => item.date === date)); }
export function weeklyCalories(items: LoggedFood[], dates: string[]) { return dates.map(date => { const entries = items.filter(item => item.date === date); return { date, kcal: entries.length ? calorieTotals(entries).kcal : null }; }); }
>>>>>>> 6636646 (Add Calorie tracker feature)
export function stats(state: State, today = localDate()) {
  let earned = 0, balance = 0, perfectDays = 0; const dates = new Set(state.entries.map(e => e.date));
  for (const h of state.habits) dates.add(h.createdAt.slice(0, 10));
  const orderedDates = [...dates, ...state.profile.claimed].filter((d, i, all) => all.indexOf(d) === i).sort();
  for (const d of orderedDates) { const x = daily(state, d, today); if (x.perfect) { earned += 25; balance += 25; perfectDays++; } else if (x.missed && x.pending === 0) balance = Math.max(0, balance - 5); if (state.profile.claimed.includes(d)) balance = Math.max(0, balance - 1000); }
  let streak = 0, cursor = today;
  if (!daily(state, today, today).perfect) cursor = addDays(today, -1);
  while (daily(state, cursor, today).perfect && streak < 3650) { streak++; cursor = addDays(cursor, -1); }
  let best = 0, run = 0; const ordered = [...dates].sort();
  for (let i = 0; i < ordered.length; i++) { if (daily(state, ordered[i], today).perfect && (i === 0 || ordered[i] === addDays(ordered[i - 1], 1))) run++; else run = daily(state, ordered[i], today).perfect ? 1 : 0; best = Math.max(best, run); }
  const level = earned >= 750 ? 'Unstoppable' : earned >= 500 ? 'Focused' : earned >= 250 ? 'Consistent' : 'Starter';
  return { earned, balance: Math.max(0, balance), perfectDays, streak, best, level };
}
export const BADGES = [ ['First Habit', 'Create your first habit'], ['First Perfect Day', 'Complete every active habit in one day'], ['Perfect Week', 'Complete 7 perfect days in a row'], ['30 Perfect Days', 'Complete 30 perfect days'], ['Comeback', 'Have a perfect day right after a missed one'], ['First Relax Day', 'Claim your first Relax Day'] ] as const;
