'use client';
import { emptyState, type State } from './model';
const KEY = 'revolutionos:v1';
export function loadState(): State {
  try { const raw = localStorage.getItem(KEY); if (!raw) return emptyState(); const data: unknown = JSON.parse(raw); if (!validState(data)) throw new Error('Saved data is incomplete or invalid. Your original data is still in this browser.'); return { ...data, sample: !!data.sample }; }
  catch (error) { if (error instanceof SyntaxError) throw new Error('Saved data could not be read. Export or clear it from Settings to continue.'); throw error; }
}
export function saveState(state: State) { localStorage.setItem(KEY, JSON.stringify(state)); }
function validState(value: unknown): value is State {
  if (!value || typeof value !== 'object') return false;
  const s = value as Partial<State>;
  const text = (v: unknown) => typeof v === 'string';
  return Array.isArray(s.habits) && s.habits.every(h => !!h && text(h.id) && text(h.name) && text(h.createdAt) && Array.isArray(h.pauses) && h.pauses.every(p => !!p && text(p.start) && (p.end === undefined || text(p.end))))
    && Array.isArray(s.entries) && s.entries.every(e => !!e && text(e.date) && text(e.habitId) && (e.status === 'done' || e.status === 'missed') && (e.reason === undefined || text(e.reason)) && (e.note === undefined || text(e.note)))
    && !!s.profile && Array.isArray(s.profile.claimed) && s.profile.claimed.every(text) && Array.isArray(s.profile.badges) && s.profile.badges.every(text);
}
