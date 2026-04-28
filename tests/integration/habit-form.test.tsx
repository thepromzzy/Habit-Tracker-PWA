import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import DashboardPage from "@/app/dashboard/page";

const push = vi.fn();
const replace = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, replace }),
}));

function seedSession() {
  localStorage.setItem(
    "habit-tracker-session",
    JSON.stringify({ userId: "u1", email: "user@example.com" }),
  );
}

describe("habit form", () => {
  beforeEach(() => {
    localStorage.clear();
    push.mockClear();
    replace.mockClear();
    seedSession();
  });

  it("shows a validation error when habit name is empty", async () => {
    render(<DashboardPage />);
    fireEvent.click(await screen.findByTestId("create-habit-button"));
    fireEvent.click(screen.getByTestId("habit-save-button"));
    expect(await screen.findByText("Habit name is required")).toBeInTheDocument();
  });

  it("creates a new habit and renders it in the list", async () => {
    render(<DashboardPage />);
    fireEvent.click(await screen.findByTestId("create-habit-button"));
    fireEvent.change(screen.getByTestId("habit-name-input"), {
      target: { value: "Drink Water" },
    });
    fireEvent.click(screen.getByTestId("habit-save-button"));

    await waitFor(() => {
      expect(screen.getByTestId("habit-card-drink-water")).toBeInTheDocument();
    });
  });

  it("edits an existing habit and preserves immutable fields", async () => {
    localStorage.setItem(
      "habit-tracker-habits",
      JSON.stringify([
        {
          id: "h1",
          userId: "u1",
          name: "Drink Water",
          description: "",
          frequency: "daily",
          createdAt: "2026-04-20T00:00:00.000Z",
          completions: ["2026-04-27"],
        },
      ]),
    );

    render(<DashboardPage />);
    fireEvent.click(await screen.findByTestId("habit-edit-drink-water"));
    fireEvent.change(screen.getByTestId("habit-name-input"), {
      target: { value: "Drink More Water" },
    });
    fireEvent.click(screen.getByTestId("habit-save-button"));

    const habits = JSON.parse(localStorage.getItem("habit-tracker-habits") || "[]");
    expect(habits[0]).toMatchObject({
      id: "h1",
      userId: "u1",
      createdAt: "2026-04-20T00:00:00.000Z",
      completions: ["2026-04-27"],
      frequency: "daily",
      name: "Drink More Water",
    });
  });

  it("deletes a habit only after explicit confirmation", async () => {
    localStorage.setItem(
      "habit-tracker-habits",
      JSON.stringify([
        {
          id: "h1",
          userId: "u1",
          name: "Drink Water",
          description: "",
          frequency: "daily",
          createdAt: "2026-04-20T00:00:00.000Z",
          completions: [],
        },
      ]),
    );
    render(<DashboardPage />);
    await screen.findByTestId("habit-card-drink-water");
    fireEvent.click(screen.getByTestId("habit-delete-drink-water"));
    fireEvent.click(screen.getByTestId("confirm-delete-button"));
    await waitFor(() => {
      expect(screen.queryByTestId("habit-card-drink-water")).not.toBeInTheDocument();
    });
  });

  it("toggles completion and updates the streak display", async () => {
    localStorage.setItem(
      "habit-tracker-habits",
      JSON.stringify([
        {
          id: "h1",
          userId: "u1",
          name: "Drink Water",
          description: "",
          frequency: "daily",
          createdAt: "2026-04-20T00:00:00.000Z",
          completions: [],
        },
      ]),
    );
    render(<DashboardPage />);
    fireEvent.click(await screen.findByTestId("habit-complete-drink-water"));
    await waitFor(() => {
      expect(screen.getByTestId("habit-streak-drink-water")).toHaveTextContent("Current streak: 1");
    });
  });
});
