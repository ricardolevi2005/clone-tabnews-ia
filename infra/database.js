import { Pool } from "pg";

function criarPool() {
  const pool = new Pool({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    connectionTimeoutMillis: 3000,
  });
  // Sem este listener, a queda de uma conexão ociosa derruba o processo.
  pool.on("error", (erro) => console.error("Conexão ociosa perdida:", erro));
  return pool;
}

// Guardado no globalThis para o hot reload do `next dev` não criar vários pools.
export function query(...argumentos) {
  globalThis.poolDoBanco ??= criarPool();
  return globalThis.poolDoBanco.query(...argumentos);
}
