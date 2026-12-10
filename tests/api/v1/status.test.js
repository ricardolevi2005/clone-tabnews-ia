import { Client } from "pg";
import { describe, expect, inject, onTestFinished, test } from "vitest";

const url = `${inject("urlBase")}/api/v1/status`;

async function conectarAoBanco() {
  const cliente = new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  });
  await cliente.connect();
  onTestFinished(() => cliente.end());
  return cliente;
}

async function buscarStatus() {
  const resposta = await fetch(url);
  expect(resposta.status).toBe(200);
  return resposta.json();
}

describe("GET /api/v1/status", () => {
  test("retorna a data e a hora atual", async () => {
    const antes = Date.now();
    const { updated_at } = await buscarStatus();
    const depois = Date.now();

    expect(new Date(updated_at).toISOString()).toBe(updated_at);
    expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(antes);
    expect(Date.parse(updated_at)).toBeLessThanOrEqual(depois);
  });

  test("retorna a versão e o máximo de conexões do banco", async () => {
    const cliente = await conectarAoBanco();
    const versao = await cliente.query("SHOW server_version");
    const maximo = await cliente.query("SHOW max_connections");

    const { database } = (await buscarStatus()).dependencies;
    expect(database.version).toBe(versao.rows[0].server_version);
    expect(database.max_connections).toBe(
      Number(maximo.rows[0].max_connections),
    );
  });

  test("responde sem erro", async () => {
    await fetch(url);
  });

  test("conta as conexões abertas no banco", async () => {
    // A primeira chamada também garante que o pool do servidor já conectou.
    const antes = (await buscarStatus()).dependencies.database;
    expect(antes.opened_connections).toBeGreaterThanOrEqual(1);

    await Promise.all([
      conectarAoBanco(),
      conectarAoBanco(),
      conectarAoBanco(),
    ]);

    const depois = (await buscarStatus()).dependencies.database;
    expect(depois.opened_connections).toBe(antes.opened_connections + 3);
  });
});
