import { expect, test, type Page } from "@playwright/test";

const storageKey = "guaiamu.claim.preview";

async function fillFixture(page: Page) {
  // Dados exclusivamente fictícios. Nenhum serviço recebe estes valores.
  await page.locator("#holder-name").fill("Pessoa Fictícia");
  await page.locator("#holder-email").fill("example@example.invalid");
  await page.locator("#holder-phone").fill("00000000000");
  await page.locator("#holder-company").fill("Empresa de Teste");
  await page.locator("#holder-document").fill("00000000000");
  await page.locator("#holder-relation").selectOption("Agente Autorizado");
}

const submit = (page: Page) => page.getByRole("button", { name: "Registrar prévia de reivindicação" });

test("URL direta não inventa protocolo e permite iniciar a prévia", async ({ page }) => {
  await page.goto("/business/claim/success");
  await expect(page.getByRole("heading", { name: "Nenhuma prévia registrada" })).toBeVisible();
  expect(await page.evaluate((key) => sessionStorage.getItem(key), storageKey)).toBeNull();
  await page.getByRole("link", { name: "Iniciar demonstração" }).click();
  await expect(page).toHaveURL(/\/business\/claim$/);
});

test("formulário fictício mantém protocolo e consentimentos após recarregar", async ({ page }) => {
  await page.goto("/business/claim");
  await expect(page.locator("#consent-contact")).not.toBeChecked();
  await expect(page.locator("#consent-news")).not.toBeChecked();
  await fillFixture(page);
  await page.locator("#consent-contact").check();
  await submit(page).click();
  await expect(page).toHaveURL(/\/business\/claim\/success$/);
  await expect(page.getByRole("heading", { name: "Prévia registrada no seu navegador." })).toBeVisible();
  const record = await page.evaluate((key) => JSON.parse(sessionStorage.getItem(key) ?? "null"), storageKey);
  expect(record).toEqual({
    protocol: expect.stringMatching(/^GUA-\d{8}-\d{4}$/),
    registeredAt: expect.any(String),
    contactConsent: true,
    newsConsent: false,
  });
  await expect(page.getByText(record.protocol, { exact: true })).toBeVisible();
  await expect(page.getByText("Contato sobre a solicitação: autorizado nesta prévia")).toBeVisible();
  await page.reload();
  await expect(page.getByText(record.protocol, { exact: true })).toBeVisible();
  await expect(page.getByText("Novidades: sem interesse")).toBeVisible();
});

test("registro legado é normalizado sem nome e com consentimentos", async ({ page }) => {
  await page.addInitScript((key) => {
    sessionStorage.setItem(key, JSON.stringify({
      protocol: "GUA-20260101-0000",
      registeredAt: "2026-01-01T00:00:00Z",
      holderName: "Pessoa Fictícia",
      consentContact: false,
      consentNews: true,
    }));
  }, storageKey);
  await page.goto("/business/claim/success");
  await expect(page.getByText("GUA-20260101-0000", { exact: true })).toBeVisible();
  await expect(page.getByText("Novidades: interesse registrado nesta prévia")).toBeVisible();
  const record = await page.evaluate((key) => JSON.parse(sessionStorage.getItem(key) ?? "null"), storageKey);
  expect(record).toEqual({
    protocol: "GUA-20260101-0000", registeredAt: "2026-01-01T00:00:00Z",
    contactConsent: false, newsConsent: true,
  });
});

test("armazenamento bloqueado não confirma nem navega", async ({ page }) => {
  await page.addInitScript((key) => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (this === sessionStorage && name === key) throw new DOMException("Blocked fixture", "SecurityError");
      return original.call(this, name, value);
    };
  }, storageKey);
  await page.goto("/business/claim");
  await fillFixture(page);
  await submit(page).click();
  await expect(page.getByText("O navegador bloqueou o armazenamento local. Nenhuma prévia foi registrada.")).toBeVisible();
  await expect(page).toHaveURL(/\/business\/claim$/);
  expect(await page.evaluate((key) => sessionStorage.getItem(key), storageKey)).toBeNull();
});

test("formulário inválido não registra e foca o erro", async ({ page }) => {
  await page.goto("/business/claim");
  await submit(page).click();
  await expect(page.locator("#holder-name")).toBeFocused();
  await expect(page.locator("#holder-name-error")).toBeVisible();
  await expect(page).toHaveURL(/\/business\/claim$/);
  expect(await page.evaluate((key) => sessionStorage.getItem(key), storageKey)).toBeNull();
});
