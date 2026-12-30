'use client';
<<<<<<< HEAD
import { emptyState, type State } from './model';
const KEY = 'revolutionos:v1';
export function loadState(): State {
  try { const raw = localStorage.getItem(KEY); if (!raw) return emptyState(); const data: unknown = JSON.parse(raw); if (!validState(data)) throw new Error('Saved data is incomplete or invalid. Your original data is still in this browser.'); return { ...data, sample: !!data.sample }; }
  catch (error) { if (error instanceof SyntaxError) throw new Error('Saved data could not be read. Export or clear it from Settings to continue.'); throw error; }
}
export function saveState(state: State) { localStorage.setItem(KEY, JSON.stringify(state)); }
=======
import { emptyCalories, emptyState, type CaloriesState, type State } from './model';
const KEY = 'revolutionos:v1';
export function loadState(): State {
  try { const raw = localStorage.getItem(KEY); if (!raw) return emptyState(); return parseSavedState(raw); }
  catch (error) { if (error instanceof SyntaxError) throw new Error('Saved data could not be read. Export or clear it from Settings to continue.'); throw error; }
}
export function saveState(state: State) { localStorage.setItem(KEY, JSON.stringify(state)); }
export function parseSavedState(raw: string): State {
  const value: unknown = JSON.parse(raw);
  if (!validState(value)) throw new Error('Saved data is incomplete or invalid. Your original data is still in this browser.');
  return { ...value, sample: !!value.sample, calories: value.calories ?? emptyCalories() };
}
>>>>>>> 6636646 (Add Calorie tracker feature)
function validState(value: unknown): value is State {
  if (!value || typeof value !== 'object') return false;
  const s = value as Partial<State>;
  const text = (v: unknown) => typeof v === 'string';
  return Array.isArray(s.habits) && s.habits.every(h => !!h && text(h.id) && text(h.name) && text(h.createdAt) && Array.isArray(h.pauses) && h.pauses.every(p => !!p && text(p.start) && (p.end === undefined || text(p.end))))
    && Array.isArray(s.entries) && s.entries.every(e => !!e && text(e.date) && text(e.habitId) && (e.status === 'done' || e.status === 'missed') && (e.reason === undefined || text(e.reason)) && (e.note === undefined || text(e.note)))
<<<<<<< HEAD
    && !!s.profile && Array.isArray(s.profile.claimed) && s.profile.claimed.every(text) && Array.isArray(s.profile.badges) && s.profile.badges.every(text);
=======
    && !!s.profile && Array.isArray(s.profile.claimed) && s.profile.claimed.every(text) && Array.isArray(s.profile.badges) && s.profile.badges.every(text)
    && (s.calories === undefined || validCalories(s.calories));
}
function validCalories(value: unknown): value is CaloriesState {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const object = value as Record<string, unknown>; const arr = (k: string) => Array.isArray(object[k]);
  const snapshot = (v: unknown) => !!v && typeof v === 'object' && (typeof (v as {foodId?:unknown}).foodId === 'string' || typeof (v as {foodId?:unknown}).foodId === 'number') && typeof (v as {name?:unknown}).name === 'string' && typeof (v as {category?:unknown}).category === 'string' && ['veg','egg'].includes(String((v as {type?:unknown}).type)) && typeof (v as {serving?:unknown}).serving === 'string' && Number.isFinite((v as {kcal?:unknown}).kcal) && Number.isFinite((v as {protein_g?:unknown}).protein_g) && typeof (v as {source?:unknown}).source === 'string';
  if (!arr('logs') || !arr('customFoods') || !arr('savedMeals')) return false;
  if (object.dailyTarget !== undefined && !(typeof object.dailyTarget === 'number' && Number.isFinite(object.dailyTarget) && object.dailyTarget > 0)) return false;
  return (object.logs as unknown[]).every(v => snapshot(v) && typeof (v as {logId?:unknown}).logId === 'string' && typeof (v as {date?:unknown}).date === 'string' && ['Breakfast','Lunch','Snacks','Dinner'].includes(String((v as {meal?:unknown}).meal)) && typeof (v as {servings?:unknown}).servings === 'number' && (v as {servings:number}).servings >= .5)
    && (object.customFoods as unknown[]).every(v => snapshot({ ...(v as object), foodId: (v as {id?:unknown}).id }) && typeof (v as {id?:unknown}).id === 'string')
    && (object.savedMeals as unknown[]).every(v => !!v && typeof v === 'object' && typeof (v as {id?:unknown}).id === 'string' && typeof (v as {name?:unknown}).name === 'string' && ['Breakfast','Lunch','Snacks','Dinner'].includes(String((v as {meal?:unknown}).meal)) && Array.isArray((v as {items?:unknown}).items) && (v as {items:unknown[]}).items.every(item => snapshot(item) && typeof (item as {servings?:unknown}).servings === 'number' && (item as {servings:number}).servings >= .5));
>>>>>>> 6636646 (Add Calorie tracker feature)
}
