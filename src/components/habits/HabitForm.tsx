"use client";

import type { FormEvent } from "react";

export type HabitFormState = {
  name: string;
  description: string;
  frequency: "daily";
};

export function HabitForm({
  value,
  error,
  isEditing,
  onChange,
  onSubmit,
}: {
  value: HabitFormState;
  error: string | null;
  isEditing: boolean;
  onChange: (next: HabitFormState) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form
      data-testid="habit-form"
      className="mb-6 space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
      onSubmit={onSubmit}
    >
      {error ? <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-slate-700">Habit Name</span>
        <input
          data-testid="habit-name-input"
          value={value.name}
          onChange={(e) => onChange({ ...value, name: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-slate-700">Description</span>
        <textarea
          data-testid="habit-description-input"
          value={value.description}
          onChange={(e) => onChange({ ...value, description: e.target.value })}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-slate-700">Frequency</span>
        <select
          data-testid="habit-frequency-select"
          value={value.frequency}
          onChange={() => onChange({ ...value, frequency: "daily" })}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
        >
          <option value="daily">daily</option>
        </select>
      </label>
      <button
        data-testid="habit-save-button"
        type="submit"
        className="rounded-lg bg-blue-700 px-3 py-2 font-medium text-white transition hover:bg-blue-800"
      >
        {isEditing ? "Save Changes" : "Save Habit"}
      </button>
    </form>
  );
}

