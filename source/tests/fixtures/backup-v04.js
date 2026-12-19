// Synthetic backup in the v0.4 format (with the two old built-in plans and an Excel-imported product).
export const BACKUP_V04 = {
  format: 'nutriquest-backup', version: 1, app: '0.4.0', exportedAt: '2026-12-10T19:00:00.000Z',
  stores: {
    foods: [{ id: 'f1', name: 'Imported Test Yogurt', basis: { qty: 100, unit: 'g' }, nutr: { kcal: 60, protein: 10, carbs: 4, fat: 0.2, sugar: 4, satFat: null, fiber: null, salt: null }, portions: [], source: 'Food_Tracker.xlsx', notes: 'Import: Sugar was text "4,0" — read as 4.', archived: false, version: 1 }],
    photos: [],
    entries: [{ id: 'e1', date: '2026-12-09', meal: 'breakfast', foodId: 'f1', foodName: 'Imported Test Yogurt', amount: { qty: 150, unit: 'g' }, nutr: { kcal: 90, protein: 15, carbs: 6, fat: 0.3, sugar: 6, satFat: null, fiber: null, salt: null }, createdAt: '2026-12-09T07:00:00.000Z' }],
    days: [{ date: '2026-12-09', complete: true, profileId: 'rest', target: { name: 'Rest Day', kcal: 2000, protein: 120, carbs: 200, fat: 60, sugarGreen: 30, sugarRed: 50 } }],
    profiles: [{ id: 'rest', name: 'Rest Day', order: 0, kcal: 2000, protein: 120, carbs: 200, fat: 60, sugarGreen: 30, sugarRed: 50, weekdays: [] },
      { id: 'workout', name: 'Workout Day', order: 1, kcal: 2300, protein: 130, carbs: 260, fat: 65, sugarGreen: 30, sugarRed: 50, weekdays: [1, 3] }],
    combos: [], weights: [], events: [{ id: 'x1', type: 'achievement', achId: 'awakening', xp: 100, at: '2026-12-09T07:00:00.000Z' }],
    settings: [['tz', 'Europe/Berlin'], ['language', 'ar'], ['theme', 'light'], ['gamification', true]]
  }
};
