# lustduo

App web privado de um casal. Cada pessoa responde sozinha um catálogo de fantasias, marcando Quero ou Passo. Quando os dois fecham um tema, o app revela só as cartas em que os dois marcaram Quero. Decisão individual nunca é mostrada.

## Desenvolvimento

```
pnpm install
pnpm dev
```

Precisa de um `.env` com `DATABASE_URL` (ver `.env.example`), das migrations aplicadas com `pnpm db:migrate` e das duas contas criadas com `pnpm db:add-user`.

```
pnpm lint
pnpm typecheck
pnpm test
```

As convenções do projeto e as regras para agentes estão em [AGENTS.md](AGENTS.md).
