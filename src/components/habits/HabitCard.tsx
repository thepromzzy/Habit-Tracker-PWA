"use client";

import { getHabitSlug } from "@/lib/slug";
import { calculateCurrentStreak } from "@/lib/streaks";
import { todayISO } from "@/lib/storage";
import type { Habit } from "@/types/habit";

export function HabitCard({
  habit,
  confirmDelete,
  onToggleComplete,
  onEdit,
  onRequestDelete,
  onConfirmDelete,
}: {
  habit: Habit;
  confirmDelete: boolean;
  onToggleComplete: (habit: Habit) => void;
  onEdit: (habit: Habit) => void;
  onRequestDelete: (habitId: string) => void;
  onConfirmDelete: (habitId: string) => void;
}) {
  const slug = getHabitSlug(habit.name);
  const streak = calculateCurrentStreak(habit.completions);
  const completedToday = habit.completions.includes(todayISO());

  return (
    <article
      key={habit.id}
      data-testid={`habit-card-${slug}`}
      className={`rounded-xl border p-4 shadow-sm ${completedToday ? "border-green-300 bg-green-50" : "border-slate-200 bg-white"}`}
    >
      <h2 className="text-lg font-semibold text-slate-900">{habit.name}</h2>
      <p className="mb-2 text-sm text-slate-600">{habit.description || "No description"}</p>
      <p data-testid={`habit-streak-${slug}`} className="mb-3 text-sm font-medium text-slate-700">
        Current streak: {streak}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          data-testid={`habit-complete-${slug}`}
          className="rounded-lg bg-green-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-green-800"
          onClick={() => onToggleComplete(habit)}
        >
          {completedToday ? "Unmark Today" : "Complete Today"}
        </button>
        <button
          type="button"
          data-testid={`habit-edit-${slug}`}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          onClick={() => onEdit(habit)}
        >
          Edit
        </button>
        <button
          type="button"
          data-testid={`habit-delete-${slug}`}
          className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
          onClick={() => onRequestDelete(habit.id)}
        >
          Delete
        </button>
      </div>
      {confirmDelete ? (
        <button
          type="button"
          data-testid="confirm-delete-button"
          className="mt-3 rounded-lg bg-red-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-800"
          onClick={() => onConfirmDelete(habit.id)}
        >
          Confirm Delete
        </button>
      ) : null}
    </article>
  );
}

