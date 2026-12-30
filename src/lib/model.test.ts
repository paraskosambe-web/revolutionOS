import { describe, expect, it } from 'vitest';
import { activeOn, addDays, completionFor, daily, emptyState, stats, type Habit, type State } from './model';

const habit = (id = 'h1', createdAt = '2026-01-01T12:00:00'): Habit => ({ id, name: id, description: '', createdAt, pauses: [] });
const withHabit = (h = habit()): State => ({ ...emptyState(), habits: [h] });

describe('RevolutionOS rules', () => {
  it('awards 25 points when all active habits are done and applies one five point penalty for misses', () => {
    const state = withHabit(); state.habits.push(habit('h2'));
    state.entries = [{ date: '2026-01-10', habitId: 'h1', status: 'done' }, { date: '2026-01-10', habitId: 'h2', status: 'done' }];
    expect(daily(state, '2026-01-10', '2026-01-12').points).toBe(25);
    state.entries[1] = { date: '2026-01-10', habitId: 'h2', status: 'missed', reason: 'Forgot' };
    expect(daily(state, '2026-01-10', '2026-01-12').points).toBe(-5);
  });
  it('locks an unmarked day after the following day as missed', () => {
    const state = withHabit();
    expect(daily(state, '2026-01-10', '2026-01-12').pending).toBe(0);
    expect(daily(state, '2026-01-10', '2026-01-12').missed).toBe(1);
    expect(daily(state, '2026-01-10', '2026-01-12').points).toBe(-5);
    expect(daily(state, '2026-01-11', '2026-01-12').pending).toBe(1);
  });
  it('does not count paused days, and resumes counting after the pause ends', () => {
    const h = { ...habit(), pauses: [{ start: '2026-01-05', end: '2026-01-08' }] };
    expect(activeOn(h, '2026-01-04')).toBe(true);
    expect(activeOn(h, '2026-01-06')).toBe(false);
    expect(activeOn(h, '2026-01-09')).toBe(true);
  });
  it('keeps a deleted habit in earlier history and hides it starting on its deletion date', () => {
    const h = { ...habit(), deletedAt: '2026-01-10T12:00:00' };
    expect(activeOn(h, '2026-01-09')).toBe(true);
    expect(activeOn(h, '2026-01-10')).toBe(false);
  });
  it('counts levels from points ever earned while spend and penalties affect only balance', () => {
    const state = withHabit();
    state.entries = Array.from({ length: 42 }, (_, i) => ({ date: addDays('2026-01-01', i), habitId: 'h1', status: 'done' as const }));
    state.profile.claimed = ['2026-02-11'];
    const result = stats(state, '2026-02-12');
    expect(result.earned).toBe(1050);
    expect(result.level).toBe('Unstoppable');
    expect(result.balance).toBe(50);
  });
  it('reports the current and best perfect day streak', () => {
    const state = withHabit();
    const dates = ['2026-01-01','2026-01-02','2026-01-03','2026-01-05','2026-01-06'];
    state.entries = dates.map(date => ({ date, habitId: 'h1', status: 'done' as const }));
    expect(stats(state, '2026-01-06').streak).toBe(2);
    expect(stats(state, '2026-01-06').best).toBe(3);
  });
  it('does not award or penalize days with no active habits', () => {
    expect(daily(emptyState(), '2026-01-01', '2026-01-05').points).toBe(0);
  });
  it('omits dates before the first habit from completion and returns no data when none are eligible', () => {
    const state = withHabit(habit('h1', '2026-01-03T12:00:00'));
    state.entries.push({ date: '2026-01-03', habitId: 'h1', status: 'done' });
    expect(completionFor(state, ['2026-01-01', '2026-01-02', '2026-01-03'], '2026-01-03')).toBe(100);
    expect(completionFor(state, ['2026-01-01', '2026-01-02'], '2026-01-03')).toBeNull();
  });
});
