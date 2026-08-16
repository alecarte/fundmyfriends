/**
 * Runtime guardrail smoke: the deployed app must deny by default and noindex
 * every round surface. Complements the static suite in packages/guardrails.
 */
import { expect, test } from "@playwright/test";

test("home page renders and is public-safe", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "FundMyFriends" })).toBeVisible();
});

test("/app/* without a session redirects to /sign-in, noindexed", async ({ request }) => {
  const res = await request.get("/app/rounds", { maxRedirects: 0 });
  expect([302, 307, 308]).toContain(res.status());
  expect(res.headers()["location"]).toContain("/sign-in");
  expect(res.headers()["x-robots-tag"]).toContain("noindex");
});

test("/r/* without a plausible token 404s, noindexed", async ({ request }) => {
  const res = await request.get("/r/bogus", { maxRedirects: 0 });
  expect(res.status()).toBe(404);
  expect(res.headers()["x-robots-tag"]).toContain("noindex");
});

test("robots.txt disallows round trees", async ({ request }) => {
  const res = await request.get("/robots.txt");
  const body = await res.text();
  expect(body).toContain("Disallow: /r/");
  expect(body).toContain("Disallow: /app/");
});
