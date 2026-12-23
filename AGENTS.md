# AGENTS.md — lustduo

> **A preencher:** descrição do produto, público e escopo do MVP. Enquanto esta seção estiver assim, pergunte ao dono antes de assumir qualquer requisito.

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
- Stack: TypeScript em Node 22+, com pnpm. Framework, banco e hospedagem ainda não definidos: decida com o dono antes de adicionar qualquer um (ver `minimal-code.md` sobre dependências).
- Estrutura: `src/` o código; `tests/` os testes das ferramentas (`node --test`); testes do app em `src/**/*.test.ts` (Vitest). A separação por camadas entra quando o produto estiver definido.
- Comandos:
  - `pnpm install` — instalar dependências;
  - `pnpm test` — testes das ferramentas (`node --test`, em `tests/`) e do app (Vitest, `src/**/*.test.ts`);
  - `pnpm lint` — Prettier + ESLint (regras locais em `eslint-rules/`); `pnpm lint:fix` corrige;
  - `pnpm typecheck` — `tsc --noEmit`;
  - `pnpm format` / `pnpm format:check` — Prettier.
- Segurança de dependências: o Dependabot abre PR só para correções de vulnerabilidade; o CI (`.github/workflows/ci.yml`) roda lint, typecheck e testes em toda PR.
- Idioma: conversas, specs, planos, backlog e este arquivo em português; código, comentários, testes, scripts, mensagens técnicas, commits e PRs em inglês (Conventional Commits). Texto do app (UI) em português, sem travessão. Detalhes em `.agents/rules/coding-standards.md`.

## 4. Manutenção das skills
- Instaladas pelo CLI e rastreadas em `skills-lock.json`.
- Atualizar: `npx skills update` e depois `node scripts/sync-skills.mjs`.
- Adicionar: `npx skills add <owner/repo> -s <skill> -a universal --copy -y` e depois `node scripts/sync-skills.mjs`; acrescente a skill na tabela de `.agents/rules/workflow.md`.
- Remover: apague `.agents/skills/<nome>`, tire do `skills-lock.json` e rode `node scripts/sync-skills.mjs`.
- Skills que o CLI não instala (copiadas na mão, com referências trazidas para dentro da pasta): registrar origem, commit e licença em `.agents/VENDORED.md`.
- O conjunto atual veio do projeto jiu-jitsu, nos mesmos commits registrados no `skills-lock.json`.
