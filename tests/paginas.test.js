import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra Em Construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);
    // Confere o <h1>: o <title> do layout também contém "Em Construção".
    expect(await resposta.text()).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });
});

describe("GET de endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
