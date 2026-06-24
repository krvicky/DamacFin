import { test, expect } from "@playwright/test";

const BASE = "http://localhost:3333/valuationiq/";

test.beforeEach(async ({ page }) => {
  await page.goto(BASE);
  // Dismiss any modals or overlays
  await page.waitForLoadState("domcontentloaded");
});

// --- Phase 1: Critical fixes ---

test("Controls tab is removed", async ({ page }) => {
  await expect(page.locator('[data-tab="controls"]')).toHaveCount(0);
});

test("12 nav tabs are present", async ({ page }) => {
  const tabs = page.locator(".nav-btn.tab");
  await expect(tabs).toHaveCount(12);
});

test("QoE tab is renamed to Quality", async ({ page }) => {
  const qoeTab = page.locator('[data-tab="qoe"]');
  await expect(qoeTab).toContainText("Quality");
});

test("Evidence tab is renamed to Audit Trail", async ({ page }) => {
  const evidenceTab = page.locator('[data-tab="evidence"]');
  await expect(evidenceTab).toContainText("Audit Trail");
});

test("Freeze modal appears and can be cancelled", async ({ page }) => {
  await page.locator('[data-tab="approvalgate"]').click();
  await page.locator("#freezeGateButton").click();
  await expect(page.locator("#freezeModal")).toBeVisible();
  await page.locator("#freezeModalCancel").click();
  await expect(page.locator("#freezeModal")).toBeHidden();
});

// --- Phase 2: Navigation ---

test("Phase separators appear in vertical nav", async ({ page }) => {
  const seps = page.locator(".phase-sep");
  await expect(seps).toHaveCount(4);
  await expect(seps.nth(0)).toContainText("Opp");
  await expect(seps.nth(1)).toContainText("Val");
  await expect(seps.nth(2)).toContainText("DD");
  await expect(seps.nth(3)).toContainText("Gate");
});

test("All 12 tabs navigate correctly", async ({ page }) => {
  const tabIds = [
    "scenarios", "risk", "cashflow", "valuation",
    "wacc", "buildvbuy", "comps", "qoe",
    "synergies", "evidence", "approvalgate", "overview"
  ];
  for (const id of tabIds) {
    await page.locator(`[data-tab="${id}"]`).click();
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});

test("Active phase separator highlights when tab changes", async ({ page }) => {
  await page.locator('[data-tab="valuation"]').click();
  const valSep = page.locator('.phase-sep[data-phase="valuation"]');
  await expect(valSep).toHaveClass(/active/);
});

// --- Presentation mode ---

test("Presentation mode toggle works", async ({ page }) => {
  await page.locator("#presentationBtn").click();
  await expect(page.locator("body")).toHaveClass(/presentation-mode/);
  await page.locator("#presentationBtn").click();
  await expect(page.locator("body")).not.toHaveClass(/presentation-mode/);
});

// --- Screenshots for visual review ---

test("Screenshot: full app on load", async ({ page }) => {
  await page.screenshot({ path: "tests/screenshots/01-on-load.png" });
});

test("Screenshot: valuation tab", async ({ page }) => {
  await page.locator('[data-tab="valuation"]').click();
  await page.screenshot({ path: "tests/screenshots/02-valuation-tab.png" });
});

test("Screenshot: approval gate tab", async ({ page }) => {
  await page.locator('[data-tab="approvalgate"]').click();
  await page.screenshot({ path: "tests/screenshots/03-approval-gate.png" });
});

test("Screenshot: presentation mode", async ({ page }) => {
  await page.locator("#presentationBtn").click();
  await page.screenshot({ path: "tests/screenshots/04-presentation-mode.png" });
});

test("Screenshot: freeze modal", async ({ page }) => {
  await page.locator('[data-tab="approvalgate"]').click();
  await page.locator("#freezeGateButton").click();
  await page.screenshot({ path: "tests/screenshots/05-freeze-modal.png" });
});
