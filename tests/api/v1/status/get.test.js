import { expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

test("GET /api/v1/status retorna 200 com o estado do banco de dados", async () => {
  const resposta = await fetch(`${urlBase}/api/v1/status`);
  expect(resposta.status).toBe(200);

  const corpo = await resposta.json();

  expect(new Date(corpo.updated_at).toISOString()).toBe(corpo.updated_at);
  expect(corpo.dependencies.database.version).toBe("19.0");
  expect(corpo.dependencies.database.max_connections).toBe(100);
  expect(corpo.dependencies.database.opened_connections).toBe(1);
});

test("GET /api/v1/status responde", async () => {
  await fetch(`${urlBase}/api/v1/status`);
});
