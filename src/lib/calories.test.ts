import { describe, expect, it } from 'vitest';
import { calorieTotals, calorieTotalsForDate, emptyState, weeklyCalories, type LoggedFood } from './model';
import { parseSavedState } from './storage';

const log = (overrides: Partial<LoggedFood> = {}): LoggedFood => ({
  foodId: 'poha', name: 'Poha', category: 'Breakfast', type: 'veg', serving: '1 bowl',
  kcal: 250, protein_g: 6, source: 'INDB', logId: 'log-1', date: '2026-12-30',
  meal: 'Breakfast', servings: 1, ...overrides,
});

describe('calorie tracking', () => {
  it('totals multiple half-step servings for calories and protein', () => {
    expect(calorieTotals([log({ servings: 1.5 }), log({ logId: 'log-2', kcal: 100, protein_g: 4, servings: 0.5 })]))
      .toEqual({ kcal: 425, protein_g: 11 });
  });

  it('totals only the requested day and leaves unlogged chart days as no data', () => {
    const logs = [log(), log({ logId: 'log-2', date: '2026-12-29', servings: 2 })];
    expect(calorieTotalsForDate(logs, '2026-12-30')).toEqual({ kcal: 250, protein_g: 6 });
    expect(weeklyCalories(logs, ['2026-12-28', '2026-12-29', '2026-12-30']))
      .toEqual([{ date: '2026-12-28', kcal: null }, { date: '2026-12-29', kcal: 500 }, { date: '2026-12-30', kcal: 250 }]);
  });

  it('round trips calorie storage and defaults old backups to empty calorie data', () => {
    const current = emptyState();
    current.calories.logs = [log()];
    current.calories.dailyTarget = 1800;
    expect(parseSavedState(JSON.stringify(current)).calories).toEqual(current.calories);
    const old = { ...emptyState() } as Record<string, unknown>;
    delete old.calories;
    expect(parseSavedState(JSON.stringify(old)).calories).toEqual({ logs: [], customFoods: [], savedMeals: [] });
  });

  it('rejects malformed calorie data without throwing during validation', () => {
    expect(() => parseSavedState(JSON.stringify({ ...emptyState(), calories: null }))).toThrow(/invalid/i);
  });
});
