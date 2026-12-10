// Sobe o build de produção (`next start`) antes dos testes e o desliga no fim.
import { spawn } from "node:child_process";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_MAXIMO_MS = 30000;

async function esperarServidor() {
  const limite = Date.now() + TEMPO_MAXIMO_MS;
  while (Date.now() < limite) {
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }
  throw new Error(`Servidor não respondeu em ${URL_BASE}`);
}

export default async function setup({ provide }) {
  const servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "ignore",
    detached: true, // grupo próprio, para matar o npx e o next juntos
  });

  const desligar = () => {
    try {
      process.kill(-servidor.pid, "SIGTERM");
    } catch {
      // já encerrado
    }
  };

  try {
    await esperarServidor();
  } catch (erro) {
    desligar();
    throw erro;
  }

  provide("urlBase", URL_BASE);
  return desligar;
}
