import { describe, expect, it } from "vitest";
import { toggleHabitCompletion } from "@/lib/habits";
import type { Habit } from "@/types/habit";

const habit: Habit = {
  id: "habit-1",
  userId: "user-1",
  name: "Drink Water",
  description: "",
  frequency: "daily",
  createdAt: "2026-04-27T00:00:00.000Z",
  completions: [],
};

describe("toggleHabitCompletion", () => {
  it("adds a completion date when the date is not present", () => {
    expect(toggleHabitCompletion(habit, "2026-04-27").completions).toEqual(["2026-04-27"]);
  });

  it("removes a completion date when the date already exists", () => {
    const withDate = { ...habit, completions: ["2026-04-27"] };
    expect(toggleHabitCompletion(withDate, "2026-04-27").completions).toEqual([]);
  });

  it("does not mutate the original habit object", () => {
    const original = { ...habit, completions: ["2026-04-27"] };
    toggleHabitCompletion(original, "2026-04-28");
    expect(original.completions).toEqual(["2026-04-27"]);
  });

  it("does not return duplicate completion dates", () => {
    const duplicated = { ...habit, completions: ["2026-04-27", "2026-04-27"] };
    expect(toggleHabitCompletion(duplicated, "2026-04-28").completions).toEqual([
      "2026-04-27",
      "2026-04-28",
    ]);
  });
});
