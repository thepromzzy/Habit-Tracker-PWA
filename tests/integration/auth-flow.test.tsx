import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { LoginForm } from "@/components/auth/LoginForm";
import { SignupForm } from "@/components/auth/SignupForm";

const push = vi.fn();
const replace = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, replace }),
}));

describe("auth flow", () => {
  beforeEach(() => {
    localStorage.clear();
    push.mockClear();
    replace.mockClear();
  });

  it("submits the signup form and creates a session", () => {
    render(<SignupForm />);
    fireEvent.change(screen.getByTestId("auth-signup-email"), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(screen.getByTestId("auth-signup-password"), {
      target: { value: "password123" },
    });
    fireEvent.click(screen.getByTestId("auth-signup-submit"));

    expect(JSON.parse(localStorage.getItem("habit-tracker-users") || "[]")).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem("habit-tracker-session") || "null")).toMatchObject({
      email: "user@example.com",
    });
  });

  it("shows an error for duplicate signup email", () => {
    localStorage.setItem(
      "habit-tracker-users",
      JSON.stringify([
        {
          id: "u1",
          email: "dupe@example.com",
          password: "pass",
          createdAt: new Date().toISOString(),
        },
      ]),
    );

    render(<SignupForm />);
    fireEvent.change(screen.getByTestId("auth-signup-email"), {
      target: { value: "dupe@example.com" },
    });
    fireEvent.change(screen.getByTestId("auth-signup-password"), {
      target: { value: "pass" },
    });
    fireEvent.click(screen.getByTestId("auth-signup-submit"));

    expect(screen.getByText("User already exists")).toBeInTheDocument();
  });

  it("submits the login form and stores the active session", () => {
    localStorage.setItem(
      "habit-tracker-users",
      JSON.stringify([
        {
          id: "u1",
          email: "login@example.com",
          password: "secret",
          createdAt: new Date().toISOString(),
        },
      ]),
    );

    render(<LoginForm />);
    fireEvent.change(screen.getByTestId("auth-login-email"), {
      target: { value: "login@example.com" },
    });
    fireEvent.change(screen.getByTestId("auth-login-password"), {
      target: { value: "secret" },
    });
    fireEvent.click(screen.getByTestId("auth-login-submit"));

    expect(JSON.parse(localStorage.getItem("habit-tracker-session") || "null")).toMatchObject({
      userId: "u1",
      email: "login@example.com",
    });
  });

  it("shows an error for invalid login credentials", () => {
    render(<LoginForm />);
    fireEvent.change(screen.getByTestId("auth-login-email"), {
      target: { value: "bad@example.com" },
    });
    fireEvent.change(screen.getByTestId("auth-login-password"), {
      target: { value: "wrong" },
    });
    fireEvent.click(screen.getByTestId("auth-login-submit"));

    expect(screen.getByText("Invalid email or password")).toBeInTheDocument();
  });
});
