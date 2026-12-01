import { test, expect } from "@playwright/test";

test("page loads with title and key sections", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.goto("/");
  await expect(page).toHaveTitle(/QA Engineer/);
  await expect(page.locator("#home")).toBeVisible();
  await expect(page.locator("#about")).toBeVisible();
  await expect(page.locator("#projects")).toBeVisible();
  await expect(page.locator("#contact")).toBeVisible();

  expect(errors).toEqual([]);
});

test("navbar link smooth-scrolls to a section", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Experience" }).first().click();
  await expect(page.locator("#experience")).toBeInViewport({ timeout: 6000 });
});

test("section dots navigation is present", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("navigation", { name: "Section navigation" }),
  ).toBeVisible();
});

test("mobile navigation opens, closes on Escape, and follows a section link", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.locator(
    'header button[aria-controls="mobile-navigation"]',
  );
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();

  await toggle.click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("button", { name: "About" })
    .click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("page does not overflow a narrow mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/");
  await page.waitForTimeout(1200);
  const dimensions = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    const offenders = [...document.querySelectorAll("body *")]
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName.toLowerCase(),
          className:
            typeof element.className === "string" ? element.className : "",
          text: element.textContent?.trim().slice(0, 40) ?? "",
          left: Math.round(rect.left),
          right: Math.round(rect.right),
        };
      })
      .filter((element) => element.right > viewport + 1)
      .sort((a, b) => b.right - a.right)
      .slice(0, 10);
    return {
      viewport,
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      documentWidth: document.documentElement.getBoundingClientRect().width,
      bodyWidth: document.body.getBoundingClientRect().width,
      bodyScrollWidth: document.body.scrollWidth,
      overflowingDescendants: [...document.querySelectorAll("body *")]
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName.toLowerCase(),
            className:
              typeof element.className === "string" ? element.className : "",
            clientWidth: element.clientWidth,
            scrollWidth: element.scrollWidth,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
          };
        })
        .filter((element) => element.scrollWidth > element.clientWidth + 1)
        .sort(
          (a, b) =>
            b.scrollWidth - b.clientWidth - (a.scrollWidth - a.clientWidth),
        )
        .slice(0, 10),
      offenders,
    };
  });
  expect(
    dimensions.scrollWidth,
    JSON.stringify(dimensions),
  ).toBeLessThanOrEqual(dimensions.viewport);
});

test("contact form shows validation errors when submitted empty", async ({
  page,
}) => {
  await page.goto("/#contact");
  const form = page.locator('[data-testid="contact-form"]');
  await form.waitFor();
  await form.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByText("Please enter your name")).toBeVisible();
  await expect(page.getByText("Enter a valid email address")).toBeVisible();
  await expect(
    page.getByText("Message should be at least 10 characters"),
  ).toBeVisible();
});

test("contact form succeeds with valid input", async ({ page }) => {
  await page.goto("/#contact");
  const form = page.locator('[data-testid="contact-form"]');
  await form.waitFor();

  let submittedPayload: Record<string, unknown> | undefined;
  await page.route("https://api.web3forms.com/submit", async (route) => {
    submittedPayload = route.request().postDataJSON() as Record<
      string,
      unknown
    >;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        message: "Test submission accepted.",
      }),
    });
  });

  await form.locator("#cf-name").fill("QA Tester");
  await form.locator("#cf-email").fill("tester@example.com");
  await form
    .locator("#cf-message")
    .fill("This is a valid test message long enough to pass validation.");
  await form.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByText("Message sent!")).toBeVisible({ timeout: 10000 });
  expect(submittedPayload).toMatchObject({
    name: "QA Tester",
    email: "tester@example.com",
  });
});

test("contact form shows an error when the provider rejects the message", async ({
  page,
}) => {
  await page.goto("/#contact");
  const form = page.locator('[data-testid="contact-form"]');
  await form.waitFor();

  await page.route("https://api.web3forms.com/submit", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: false, message: "Rejected." }),
    });
  });

  await form.locator("#cf-name").fill("QA Tester");
  await form.locator("#cf-email").fill("tester@example.com");
  await form
    .locator("#cf-message")
    .fill("This is a valid test message long enough to pass validation.");
  await form.getByRole("button", { name: "Send message" }).click();

  await expect(
    page.getByText("Something went wrong. Please try again."),
  ).toBeVisible();
});

test("project modal contains keyboard focus and restores it on close", async ({
  page,
}) => {
  await page.goto("/#projects");

  const trigger = page.getByRole("button", { name: "Details" }).first();
  await trigger.click();
  const dialog = page.getByRole("dialog");
  const closeButton = dialog.getByRole("button", {
    name: "Close project details",
  });
  const sourceLink = dialog.getByRole("link", {
    name: "View source on GitHub",
  });

  await expect(closeButton).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(sourceLink).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(closeButton).toBeFocused();
  await expect(
    dialog.getByRole("link", { name: "Visit live demo" }),
  ).toHaveCount(0);

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("Ask Raj answers a sample question", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Open Ask Raj chat/ }).click();

  const panel = page.getByTestId("ask-raj-panel");
  await panel.locator("input").fill("What did you test at FlexiFunnels?");
  await panel.getByRole("button", { name: "Send" }).click();

  await expect(panel.getByText(/26 modules/)).toBeVisible({ timeout: 10000 });
});
