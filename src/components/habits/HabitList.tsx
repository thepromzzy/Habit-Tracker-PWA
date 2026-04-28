"use client";

import type { Habit } from "@/types/habit";
import { HabitCard } from "@/components/habits/HabitCard";

export function HabitList({
  habits,
  confirmDeleteId,
  onToggleComplete,
  onEdit,
  onRequestDelete,
  onConfirmDelete,
}: {
  habits: Habit[];
  confirmDeleteId: string | null;
  onToggleComplete: (habit: Habit) => void;
  onEdit: (habit: Habit) => void;
  onRequestDelete: (habitId: string) => void;
  onConfirmDelete: (habitId: string) => void;
}) {
  return (
    <section className="space-y-3">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          confirmDelete={confirmDeleteId === habit.id}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onRequestDelete={onRequestDelete}
          onConfirmDelete={onConfirmDelete}
        />
      ))}
    </section>
  );
}

