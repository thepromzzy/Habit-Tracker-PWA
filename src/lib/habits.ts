import type { Habit } from "@/types/habit";

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
  const nextSet = new Set(habit.completions);

  if (nextSet.has(date)) {
    nextSet.delete(date);
  } else {
    nextSet.add(date);
  }

  return {
    ...habit,
    completions: [...nextSet].sort(),
  };
}
