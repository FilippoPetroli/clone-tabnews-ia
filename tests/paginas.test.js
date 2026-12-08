import { expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

test("a página inicial retorna 200 e mostra 'Em construção'", async () => {
  const resposta = await fetch(urlBase);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toContain("<h1>🚧 Em construção</h1>");
});

test("um endereço inexistente retorna 404", async () => {
  const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
