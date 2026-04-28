import { test, expect } from "@playwright/test";

test.describe("Habit Tracker app", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.evaluate(() => localStorage.clear());
  });

  test("shows the splash screen and redirects unauthenticated users to /login", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("splash-screen")).toBeVisible();
    await page.waitForURL("**/login");
  });

  test("redirects authenticated users from / to /dashboard", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({ userId: "u1", email: "auth@example.com" }),
      );
    });
    await page.goto("/");
    await page.waitForURL("**/dashboard");
  });

  test("prevents unauthenticated access to /dashboard", async ({ page }) => {
    await page.goto("/dashboard");
    await page.waitForURL("**/login");
  });

  test("signs up a new user and lands on the dashboard", async ({ page }) => {
    await page.goto("/signup");
    await page.getByTestId("auth-signup-email").fill("new@example.com");
    await page.getByTestId("auth-signup-password").fill("password123");
    await page.getByTestId("auth-signup-submit").click();
    await page.waitForURL("**/dashboard");
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
  });

  test("logs in an existing user and loads only that user's habits", async ({ page }) => {
    await page.goto("/login");
    await page.evaluate(() => {
      localStorage.setItem(
        "habit-tracker-users",
        JSON.stringify([
          { id: "u1", email: "a@example.com", password: "pass", createdAt: new Date().toISOString() },
        ]),
      );
      localStorage.setItem(
        "habit-tracker-habits",
        JSON.stringify([
          {
            id: "h1",
            userId: "u1",
            name: "Drink Water",
            description: "",
            frequency: "daily",
            createdAt: new Date().toISOString(),
            completions: [],
          },
          {
            id: "h2",
            userId: "u2",
            name: "Read Books",
            description: "",
            frequency: "daily",
            createdAt: new Date().toISOString(),
            completions: [],
          },
        ]),
      );
    });
    await page.getByTestId("auth-login-email").fill("a@example.com");
    await page.getByTestId("auth-login-password").fill("pass");
    await page.getByTestId("auth-login-submit").click();
    await expect(page.getByTestId("habit-card-drink-water")).toBeVisible();
    await expect(page.getByTestId("habit-card-read-books")).toHaveCount(0);
  });

  test("creates a habit from the dashboard", async ({ page }) => {
    await page.goto("/signup");
    await page.getByTestId("auth-signup-email").fill("create@example.com");
    await page.getByTestId("auth-signup-password").fill("password123");
    await page.getByTestId("auth-signup-submit").click();
    await page.getByTestId("create-habit-button").click();
    await page.getByTestId("habit-name-input").fill("Drink Water");
    await page.getByTestId("habit-save-button").click();
    await expect(page.getByTestId("habit-card-drink-water")).toBeVisible();
  });

  test("completes a habit for today and updates the streak", async ({ page }) => {
    await page.goto("/signup");
    await page.getByTestId("auth-signup-email").fill("streak@example.com");
    await page.getByTestId("auth-signup-password").fill("password123");
    await page.getByTestId("auth-signup-submit").click();
    await page.getByTestId("create-habit-button").click();
    await page.getByTestId("habit-name-input").fill("Drink Water");
    await page.getByTestId("habit-save-button").click();
    await page.getByTestId("habit-complete-drink-water").click();
    await expect(page.getByTestId("habit-streak-drink-water")).toContainText("Current streak: 1");
  });

  test("persists session and habits after page reload", async ({ page }) => {
    await page.goto("/signup");
    await page.getByTestId("auth-signup-email").fill("persist@example.com");
    await page.getByTestId("auth-signup-password").fill("password123");
    await page.getByTestId("auth-signup-submit").click();
    await page.getByTestId("create-habit-button").click();
    await page.getByTestId("habit-name-input").fill("Drink Water");
    await page.getByTestId("habit-save-button").click();
    await page.reload();
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
    await expect(page.getByTestId("habit-card-drink-water")).toBeVisible();
  });

  test("logs out and redirects to /login", async ({ page }) => {
    await page.goto("/signup");
    await page.getByTestId("auth-signup-email").fill("logout@example.com");
    await page.getByTestId("auth-signup-password").fill("password123");
    await page.getByTestId("auth-signup-submit").click();
    await page.getByTestId("auth-logout-button").click();
    await page.waitForURL("**/login");
  });

  test("loads the cached app shell when offline after the app has been loaded once", async ({ page, context }) => {
    await page.goto("/login");
    await page.waitForTimeout(1500);
    await context.setOffline(true);
    await page.goto("/login");
    await expect(page.getByTestId("auth-login-submit")).toBeVisible();
    await context.setOffline(false);
  });
});
