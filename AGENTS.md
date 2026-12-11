# AGENTS.md

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA.

## Stack

- Next.js com App Router (`app/`), React e JavaScript (sem TypeScript)

## Comandos

- `npm run dev` — servidor de desenvolvimento em http://localhost:3000
- `npm run build` — build de produção
- `npm start` — serve o build de produção
- `npm run lint` — executa o ESLint
- `npm run format` — formata os arquivos com o Prettier
- `npm run format:check` — verifica a formatação sem alterar arquivos
- `docker compose up -d` — sobe o Postgres 19.0 local (credenciais em `.env.development`)
- `npm test` — sobe o banco, faz o build e roda os testes com o Vitest
- `docker compose down` — para e remove o container do banco

O hook de pre-commit (Husky + lint-staged) roda o ESLint e o Prettier nos arquivos em stage.

## Convenções

- Manter o código mínimo e simples; seguir as convenções atuais do Next.js.
- Fixar versões exatas ao instalar dependências (`npm install --save-exact`).
- Textos, commits e documentação em português.
- Toda rota precisa de um teste E2E em `tests/` (espelhando o caminho da rota, ex.: `tests/api/v1/status/get.test.js`) que faz requisições ao servidor real e usa o banco de dados real, sem mocks.
