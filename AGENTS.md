# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) desenvolvido como exercício do [curso.dev](https://curso.dev), construído com o auxílio de agentes de IA (daí o nome `clone-tabnews-ia`).

## Stack

- Next.js (App Router)
- React
- PostgreSQL (Docker local, credenciais em `.env.development`)
- Vitest

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: sobe o build de produção
- `npm test`: sobe o banco no Docker, gera o build e roda os testes

## Testes

- **Toda rota precisa de um teste E2E**, que acesse o servidor e o banco de dados de verdade, sem mocks.
- Os testes ficam em `tests/`, espelhando o caminho da rota (ex.: `/api/v1/status` → `tests/api/v1/status.test.js`).
