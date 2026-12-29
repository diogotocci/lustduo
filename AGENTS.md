# AGENTS.md — lustduo

App web privado para um casal, usado só pelo Diogo e pela Raphaela, em duas contas separadas. Cada um responde sozinho um catálogo de fantasias, carta por carta, marcando Quero ou Passo. Nenhum dos dois vê a decisão individual do outro: quando os dois fecham um tema, o app revela apenas as cartas em que os dois marcaram Quero. O objetivo é tirar de cena o risco de ser a primeira pessoa a colocar a fantasia na mesa.

Este arquivo é lido automaticamente por Claude Code (via `CLAUDE.md`), Codex, Cursor, Gemini CLI, Copilot e outros agentes. **As regras daqui têm precedência sobre as skills.**

## 1. Regras sempre ativas e skills — use sem esperar o usuário pedir

**Antes de qualquer tarefa, leia e siga todas as regras de `.agents/rules/*.md` com `trigger: always_on`** (o Claude Code recebe esse conteúdo automaticamente pelo hook de início de sessão `.agents/hooks/session-start.mjs`; outros agentes devem lê-las):

- `workflow.md` — qual skill usar em cada situação (brainstorming, TDD, debugging, verificação, revisão…), sem o usuário invocar;
- `coding-standards.md` — padrões de código (inglês no código, UI em português, sem atribuição de IA, sem emojis em saída técnica, testes, lint, commits, versionamento);
- `minimal-code.md` — escrever o mínimo de código: reusar antes de criar.

As skills ficam em `.agents/skills/<nome>/SKILL.md` (fonte da verdade) e são espelhadas em `.claude/skills/` para o Claude Code. Se houver ~1% de chance de uma skill se aplicar, **leia o SKILL.md e siga-o**, anunciando "Usando <skill> para <objetivo>". Skills de processo vêm primeiro; skills de implementação depois.

### Mapeamento de nomes (skills do Superpowers)
- `superpowers:<nome>` = `.agents/skills/<nome>`.
- `superpowers:using-git-worktrees` → não usado; trabalhe na pasta do projeto, numa branch da tarefa.
- `superpowers:finishing-a-development-branch` → não instalada; siga a seção 2 (commit, push e PR; o merge é do Diogo).

## 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge

- Cada tarefa começa do `main` atualizado, numa branch própria (`feature/`, `fix/`, `refactor/`, `chore/`, `test/`, `docs/` + nome curto em kebab-case). Pequenos ajustes da mesma tarefa continuam na mesma branch.
- Antes de começar: `git status`; nunca descarte, faça stash ou commit de mudanças que não são da tarefa (`git reset --hard`, `git clean`, `git checkout -- .` são proibidos sem pedido explícito).
- O agente faz `git commit` (Conventional Commits, em inglês), `git push` da branch da tarefa e abre o PR para o `main`.
- O agente **nunca** faz merge de PR, nunca faz push direto no `main` e nunca usa `--force`.
- Commits e PRs nunca levam atribuição de IA (sem `Co-authored-by` de ferramenta, link de sessão ou rodapé "Generated with").
- Último commit de cada PR: bump de versão SemVer (`chore(release): x.y.z`), ver `coding-standards.md`.

## 3. Projeto
- Repositório: `https://github.com/diogotocci/lustduo` · branch padrão: `main`.
- Stack: Next.js 16 (App Router, TypeScript) na Vercel; Postgres (Neon pela Vercel) com Drizzle ORM; CSS puro, sem Tailwind e sem biblioteca de componentes. Node 22+ e pnpm.
- Produto: só a Interseção Secreta. Roleta, avaliação, favoritas, os jogos e as demais experiências estão fora do escopo até decisão em contrário.
- Catálogo: `src/content/catalog.ts`, 11 temas em ordem fixa do mais leve ao mais pesado, 6 a 8 cartas cada. Cada carta tem sujeito (`ela`, `ele`, `dois`), que é o que evita match falso sem seletor de papel. Os `id` das cartas são estáveis e nunca podem ser reaproveitados para outro texto: as respostas referenciam esses ids. Uma carta que muda de tema leva o `id` junto, mesmo que o prefixo deixe de combinar com o tema.
- Regras da revelação (`src/domain/progress.ts`, puro e coberto por testes): um tema por vez, igual para os dois; o tema abre quando os dois responderam todas as cartas dele; só aparecem as cartas em que os dois marcaram Quero; um tema aberto sem match nenhum é mostrado como tal. Fora de um tema revelado, `matches` é sempre vazio. Resposta é editável a qualquer momento, inclusive em tema já aberto, e o resultado reflete sempre a resposta atual dos dois.
- Já fizemos: um match pode ser marcado como realizado. A marcação é do casal, não de cada pessoa: qualquer uma das duas contas marca ou desmarca, e as duas veem o mesmo. Isso não expõe nada, porque um match já é conhecido pelos dois. Os matches feitos continuam listados, depois dos pendentes.
- Quero de novo: num match já feito, cada pessoa marca se quer repetir. Essa marcação é individual e visível: cada uma vê a da outra, com nome. Quando as duas marcam, o match volta para a lista de pendentes; marcar como feito de novo limpa as duas marcações. Não é um dado cego: um match já é conhecido pelos dois.
- Ordem dos matches: cada pessoa ordena os matches pendentes na fila dela, arrastando na tela Ordenar, que tem também um atalho Topo em cada linha, porque arrastar da posição 40 até a 1 seria inviável. As duas filas são visíveis para as duas, porque a ordem não revela nenhuma decisão individual. Um match novo entra no fim da fila, na ordem do catálogo.
- Navegação: quatro abas no rodapé, como app nativo. Responder (`/`), Matches (`/matches`, só os pendentes na sua ordem), Feitos (`/feitos`) e Mais (`/mais`, um menu que leva a `/fila`, `/temas` e `/catalogo`, e tem o Sair). Ordenar (`/ordenar`) é uma tela à parte, aberta pelo link em Matches. Cada tela faz uma coisa: nada de empilhar tudo numa página.
- Privacidade: nenhuma tela, resposta de servidor ou mensagem pode revelar a decisão individual de uma pessoa, nem o progresso dela dentro do tema. Qualquer mudança nesse comportamento precisa de teste.
- Estrutura: `src/domain/` regras puras; `src/content/` o catálogo; `src/db/schema.ts` tabelas; `src/server/` acesso ao banco e sessão; `src/app/` telas e server actions; `drizzle/` migrations geradas.
- Instalação: PWA. Manifest em `src/app/manifest.ts`, ícones em `public/` (o `maskable` tem margem porque o Android recorta num círculo). No iPhone não existe prompt de instalação: a tela de login mostra a dica do Compartilhar do Safari, só no iOS e só fora do modo standalone.
- Login: usuário e senha, só as duas contas, criadas por script. Não existe cadastro, nem recuperação por e-mail: trocar senha é rodar o script de novo. Sem PIN e sem notificação, por decisão de escopo.
- Comandos:
  - `pnpm install` — instalar dependências;
  - `pnpm dev` — rodar local (precisa de `.env`, ver `.env.example`);
  - `pnpm test` — testes das ferramentas (`node --test`, em `tests/`) e do app (Vitest, `src/**/*.test.ts`);
  - `pnpm lint` — Prettier + ESLint (regras locais em `eslint-rules/`); `pnpm lint:fix` corrige;
  - `pnpm typecheck` e `pnpm build`;
  - `pnpm db:generate` — gerar migration depois de mudar `src/db/schema.ts`; `pnpm db:migrate` — aplicar no banco do `DATABASE_URL`;
  - `LUSTDUO_PASSWORD=... pnpm db:add-user <usuario> "<nome>"` — criar ou atualizar uma das duas contas; a senha vem da variável de ambiente, nunca da linha de comando;
  - `graphify update .` — atualizar o grafo (instalar com `uv tool install graphifyy==0.9.120`). Ver `.agents/rules/graphify.md`.
- Segurança de dependências: o Dependabot abre PR só para correções de vulnerabilidade; o CI (`.github/workflows/ci.yml`) roda lint, typecheck e testes em toda PR.
- Idioma: conversas, specs, planos, backlog e este arquivo em português; código, comentários, testes, scripts, mensagens técnicas, commits e PRs em inglês (Conventional Commits). Texto do app (UI) em português, sem travessão. Detalhes em `.agents/rules/coding-standards.md`.

## 4. Manutenção das skills
- Instaladas pelo CLI e rastreadas em `skills-lock.json`.
- Atualizar: `npx skills update` e depois `node scripts/sync-skills.mjs`.
- Adicionar: `npx skills add <owner/repo> -s <skill> -a universal --copy -y` e depois `node scripts/sync-skills.mjs`; acrescente a skill na tabela de `.agents/rules/workflow.md`.
- Remover: apague `.agents/skills/<nome>`, tire do `skills-lock.json` e rode `node scripts/sync-skills.mjs`.
- Skills que o CLI não instala (copiadas na mão, com referências trazidas para dentro da pasta): registrar origem, commit e licença em `.agents/VENDORED.md`.
- O conjunto atual veio do projeto jiu-jitsu, nos mesmos commits registrados no `skills-lock.json`.
