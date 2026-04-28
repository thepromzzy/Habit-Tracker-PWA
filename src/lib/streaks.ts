function getPreviousDate(date: string): string {
  const current = new Date(`${date}T00:00:00.000Z`);
  current.setUTCDate(current.getUTCDate() - 1);
  return current.toISOString().slice(0, 10);
}

export function calculateCurrentStreak(
  completions: string[],
  today = new Date().toISOString().slice(0, 10),
): number {
  const uniqueSorted = [...new Set(completions)].sort();
  const completionSet = new Set(uniqueSorted);

  if (!completionSet.has(today)) {
    return 0;
  }

  let streak = 0;
  let cursor = today;

  while (completionSet.has(cursor)) {
    streak += 1;
    cursor = getPreviousDate(cursor);
  }

  return streak;
}
