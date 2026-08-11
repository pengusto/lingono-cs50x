const intervals = [
  { amount: 4, unit: 'hour' },
  { amount: 8, unit: 'hour' },
  { amount: 1, unit: 'day' },
  { amount: 2, unit: 'day' },
  { amount: 4, unit: 'day' },
  { amount: 7, unit: 'day' },
  { amount: 14, unit: 'day' },
  { amount: 30, unit: 'day' },
  { amount: 60, unit: 'day' },
  { amount: 120, unit: 'day' }
] as const;

export function nextLevel(currentLevel: number, wasCorrect: boolean): number {
  const delta = wasCorrect ? 1 : -1;
  return Math.max(1, Math.min(10, currentLevel + delta));
}

export function nextReviewAt(level: number, from = new Date()): string {
  const interval = intervals[level - 1] ?? intervals[0];
  const next = new Date(from);

  if (interval.unit === 'hour') {
    next.setHours(next.getHours() + interval.amount);
  } else {
    next.setDate(next.getDate() + interval.amount);
  }

  return next.toISOString();
}

export function intervalLabel(level: number): string {
  const interval = intervals[level - 1] ?? intervals[0];
  return `${interval.amount} ${interval.unit}${interval.amount === 1 ? '' : 's'}`;
}
