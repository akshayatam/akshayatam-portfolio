import { expect, test, type Page } from "@playwright/test";

const FORM_ENDPOINT = "https://formspree.io/**";

async function fillContactForm(page: Page) {
  const form = page.locator("form");

  await form.getByRole("textbox", { name: "Name", exact: true }).fill("Regression Test");

  await form.getByRole("textbox", { name: "Email", exact: true }).fill("test@example.com");

  await form.getByRole("textbox", { name: "Subject", exact: true }).fill("Automated test");

  await form
    .getByRole("textbox", { name: "Message", exact: true })
    .fill("This is an intercepted automated regression test.");
}

test.describe("Contact form", () => {
  test("rejects empty submissions", async ({ page }) => {
    let requests = 0;

    await page.route(FORM_ENDPOINT, async (route) => {
      requests += 1;
      await route.abort();
    });

    await page.goto("/contact");

    await page
      .getByRole("button", {
        name: "Send message",
        exact: true,
      })
      .click();

    await expect(page.getByText("Please enter your name.")).toBeVisible();

    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();

    await expect(page.getByText("Please add a subject.")).toBeVisible();

    await expect(page.getByText("Please write at least 10 characters.")).toBeVisible();

    expect(requests).toBe(0);
  });

  test("handles a successful submission and resets the form", async ({ page }) => {
    let requests = 0;
    let payload: unknown;

    await page.route(FORM_ENDPOINT, async (route) => {
      requests += 1;
      payload = route.request().postDataJSON();

      await route.fulfill({
        status: 200,
        json: { ok: true },
      });
    });

    await page.goto("/contact");
    await fillContactForm(page);

    await page
      .getByRole("button", {
        name: "Send message",
        exact: true,
      })
      .click();

    await expect(
      page.getByText("Your message has been sent. Thank you for getting in touch."),
    ).toBeVisible();

    expect(requests).toBe(1);

    expect(payload).toEqual({
      name: "Regression Test",
      email: "test@example.com",
      subject: "Automated test",
      message: "This is an intercepted automated regression test.",
    });

    await expect(page.getByRole("button", { name: "Message sent" })).toBeDisabled();

    await page
      .getByRole("button", {
        name: "Send another message",
      })
      .click();

    await expect(page.getByLabel("Name", { exact: true })).toHaveValue("");

    await expect(page.getByRole("button", { name: "Send message" })).toBeEnabled();
  });

  test("preserves input after a failed submission and permits retry", async ({ page }) => {
    let requests = 0;

    await page.route(FORM_ENDPOINT, async (route) => {
      requests += 1;

      await route.fulfill({
        status: requests === 1 ? 500 : 200,
        json: { ok: requests > 1 },
      });
    });

    await page.goto("/contact");
    await fillContactForm(page);

    await page
      .getByRole("button", {
        name: "Send message",
        exact: true,
      })
      .click();

    await expect(page.locator("#form-status")).toContainText("Could not confirm delivery.");

    await expect(page.getByLabel("Subject", { exact: true })).toHaveValue("Automated test");

    await expect(page.getByRole("button", { name: "Try again" })).toBeEnabled();

    await page
      .getByRole("button", {
        name: "Try again",
      })
      .click();

    await expect(page.getByRole("button", { name: "Message sent" })).toBeDisabled();

    expect(requests).toBe(2);
  });

  test("prevents duplicate submissions while a request is pending", async ({ page }) => {
    let requests = 0;
    let releaseResponse: () => void = () => {};

    const pendingResponse = new Promise<void>((resolve) => {
      releaseResponse = resolve;
    });

    await page.route(FORM_ENDPOINT, async (route) => {
      requests += 1;

      await pendingResponse;

      await route.fulfill({
        status: 200,
        json: { ok: true },
      });
    });

    try {
      await page.goto("/contact");
      await fillContactForm(page);

      await page
        .getByRole("button", {
          name: "Send message",
          exact: true,
        })
        .click();

      await expect.poll(() => requests).toBe(1);

      await expect(page.getByRole("button", { name: "Sending…" })).toBeDisabled();

      await expect(page.getByLabel("Name", { exact: true })).toBeDisabled();

      await page.locator("form").dispatchEvent("submit");

      expect(requests).toBe(1);

      releaseResponse();

      await expect(page.getByRole("button", { name: "Message sent" })).toBeDisabled();

      expect(requests).toBe(1);
    } finally {
      releaseResponse();
    }
  });
});
