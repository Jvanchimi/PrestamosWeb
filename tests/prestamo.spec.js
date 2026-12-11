const { test, expect } = require("@playwright/test");

async function iniciarSesion(page) {
  await page.goto("/");
  await page.getByLabel("Usuario").fill("Admin1");
  await page.getByLabel("Contraseña").fill("Empresa1");
  await page.getByRole("button", { name: "Ingresar" }).click();
  await page.getByRole("button", { name: "Solicitud de préstamo" }).click();
}

async function guardarSolicitud(page, salarios) {
  await page.getByLabel("Primer nombre").fill("Carlos");
  await page.getByLabel("Fecha de nacimiento").fill("1990-05-15");
  await page.getByLabel("Profesión").fill("Ingeniero");
  await page.getByLabel("Primer salario").fill(String(salarios[0]));
  await page.getByLabel("Segundo salario").fill(String(salarios[1]));
  await page.getByLabel("Tercer salario").fill(String(salarios[2]));
  await page.getByRole("button", { name: "Guardar" }).click();
}

test("aprueba una solicitud con promedio mayor que tres millones", async ({ page }) => {
  await iniciarSesion(page);
  await guardarSolicitud(page, [4000000, 3500000, 3800000]);
  await expect(page.getByText("Préstamo aprobado", { exact: true })).toBeVisible();
});

test("rechaza una solicitud con promedio menor o igual que tres millones", async ({ page }) => {
  await iniciarSesion(page);
  await guardarSolicitud(page, [2000000, 2500000, 1800000]);
  await expect(page.getByText("Préstamo rechazado", { exact: true })).toBeVisible();
});
