"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ProtectedRoute } from "@/components/shared/ProtectedRoute";
import { HabitForm, type HabitFormState } from "@/components/habits/HabitForm";
import { HabitList } from "@/components/habits/HabitList";
import { toggleHabitCompletion } from "@/lib/habits";
import { logout } from "@/lib/auth";
import { getHabits, getSession, makeId, saveHabits, todayISO } from "@/lib/storage";
import { validateHabitName } from "@/lib/validators";
import type { Habit } from "@/types/habit";

const initialForm: HabitFormState = { name: "", description: "", frequency: "daily" };

function DashboardInner() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [userId, setUserId] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<HabitFormState>(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [allHabits, setAllHabits] = useState<Habit[]>([]);

  useEffect(() => {
    const session = getSession();
    if (!session) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setUserId(session.userId);
    setAllHabits(getHabits());
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const userHabits = useMemo(
    () => allHabits.filter((habit) => habit.userId === userId),
    [allHabits, userId],
  );

  function persist(nextHabits: Habit[]) {
    setAllHabits(nextHabits);
    saveHabits(nextHabits);
  }

  function resetForm() {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
    setFormError(null);
  }

  function submitHabit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateHabitName(form.name);
    if (!result.valid) {
      setFormError(result.error);
      return;
    }

    if (editingId) {
      const next: Habit[] = allHabits.map((habit) =>
        habit.id === editingId
          ? {
              ...habit,
              name: result.value,
              description: form.description.trim(),
              frequency: "daily",
            }
          : habit,
      );
      persist(next);
      resetForm();
      return;
    }

    const newHabit: Habit = {
      id: makeId(),
      userId,
      name: result.value,
      description: form.description.trim(),
      frequency: "daily",
      createdAt: new Date().toISOString(),
      completions: [],
    };

    persist([...allHabits, newHabit]);
    resetForm();
  }

  function beginEdit(habit: Habit) {
    setShowForm(true);
    setEditingId(habit.id);
    setForm({ name: habit.name, description: habit.description, frequency: "daily" });
  }

  function removeHabit(habitId: string) {
    const next = allHabits.filter((habit) => habit.id !== habitId);
    persist(next);
    setConfirmDeleteId(null);
  }

  function onToggleComplete(habit: Habit) {
    const today = todayISO();
    const nextHabit = toggleHabitCompletion(habit, today);
    const next = allHabits.map((item) => (item.id === habit.id ? nextHabit : item));
    persist(next);
  }

  function onLogout() {
    logout();
    router.push("/login");
  }

  if (!ready) return null;

  return (
    <main
      data-testid="dashboard-page"
      className="min-h-screen bg-gradient-to-b from-slate-100 to-blue-50 px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mx-auto w-full max-w-3xl">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Your Habits</p>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        </div>
        <button
          type="button"
          data-testid="auth-logout-button"
          onClick={onLogout}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Logout
        </button>
      </header>

      <button
        type="button"
        data-testid="create-habit-button"
        className="mb-4 w-full rounded-lg bg-blue-700 px-3 py-2 font-medium text-white transition hover:bg-blue-800 sm:w-auto"
        onClick={() => {
          setShowForm((value) => !value);
          setEditingId(null);
          setFormError(null);
          setForm(initialForm);
        }}
      >
        {showForm ? "Close Form" : "Create Habit"}
      </button>

      {showForm ? (
        <HabitForm
          value={form}
          error={formError}
          isEditing={Boolean(editingId)}
          onChange={setForm}
          onSubmit={submitHabit}
        />
      ) : null}

      {userHabits.length === 0 ? (
        <p data-testid="empty-state" className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
          No habits yet.
        </p>
      ) : null}

      <HabitList
        habits={userHabits}
        confirmDeleteId={confirmDeleteId}
        onToggleComplete={onToggleComplete}
        onEdit={beginEdit}
        onRequestDelete={setConfirmDeleteId}
        onConfirmDelete={removeHabit}
      />
      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardInner />
    </ProtectedRoute>
  );
}
