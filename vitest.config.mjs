import { defineConfig } from "vitest/config";

// `next start` não lê o .env.development. Variáveis já definidas têm prioridade.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["./tests/servidor.js"],
    testTimeout: 15000,
  },
});
