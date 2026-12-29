# Graph Report - lustduo  (2026-12-29)

## Corpus Check
- 58 files · ~13,419 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 324 nodes · 627 edges · 20 communities (15 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `465a9bf0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- matches/page.tsx
- Coding Standards
- ci.yml
- compilerOptions
- session-start.mjs
- session.ts
- updates
- add-user.mjs
- scripts
- login/page.tsx
- AGENTS.md — lustduo
- .prettierrc.json
- layout.tsx
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md
- board.ts

## God Nodes (most connected - your core abstractions)
1. `getViewer()` - 26 edges
2. `loadBoard()` - 25 edges
3. `db()` - 20 edges
4. `Coding Standards` - 20 edges
5. `Nav()` - 19 edges
6. `next` - 16 edges
7. `compilerOptions` - 16 edges
8. `scripts` - 14 edges
9. `subjectLabel()` - 13 edges
10. `drizzle-orm` - 9 edges

## Surprising Connections (you probably didn't know these)
- `answerCard()` --calls--> `getViewer()`  [EXTRACTED]
  src/app/actions.ts → src/server/session.ts
- `signInAction()` --calls--> `signIn()`  [EXTRACTED]
  src/app/actions.ts → src/server/session.ts
- `LoginPage()` --indirect_call--> `signInAction()`  [INFERRED]
  src/app/login/page.tsx → src/app/actions.ts
- `toggleDone()` --calls--> `getViewer()`  [EXTRACTED]
  src/app/actions.ts → src/server/session.ts
- `toggleRepeat()` --calls--> `getViewer()`  [EXTRACTED]
  src/app/actions.ts → src/server/session.ts

## Import Cycles
- None detected.

## Communities (20 total, 5 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (44): local, require, dependencies, drizzle-orm@^0.45.4, next@16.5.1, postgres@^4.3.0, react-dom@^19.3.1, server-only@^0.0.1 (+36 more)

### Community 1 - "matches/page.tsx"
Cohesion: 0.19
Nodes (21): nextConfig, next, CataloguePage(), DonePage(), PartnerQueuePage(), MorePage(), CardHead(), THEME_OF (+13 more)

### Community 2 - "Coding Standards"
Cohesion: 0.10
Nodes (20): AI attribution, Coding Standards, Comments, Commits and branches, Completion quality, Configuration, Dependencies, Emojis (+12 more)

### Community 3 - "ci.yml"
Cohesion: 0.10
Nodes (20): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, check (+12 more)

### Community 4 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "session-start.mjs"
Cohesion: 0.15
Nodes (12): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+4 more)

### Community 6 - "session.ts"
Cohesion: 0.14
Nodes (30): drizzle-orm, server-only, answerCard(), moveToTop(), reorderMatches(), revalidateBoard(), signOutAction(), toggleDone() (+22 more)

### Community 7 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 8 - "add-user.mjs"
Cohesion: 0.24
Nodes (7): salt, scrypt, sql, [username, displayName], hashPassword(), scrypt, verifyPassword()

### Community 9 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, db:add-user, db:generate, db:migrate, dev, format, format:check (+6 more)

### Community 10 - "login/page.tsx"
Cohesion: 0.13
Nodes (14): react@^19.3.1, react, signInAction(), Eye(), InstallHint(), LoginPage(), Mark(), Drag (+6 more)

### Community 11 - "AGENTS.md — lustduo"
Cohesion: 0.20
Nodes (8): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — lustduo, Mapeamento de nomes (skills do Superpowers), Desenvolvimento, lustduo

### Community 12 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 13 - "layout.tsx"
Cohesion: 0.29
Nodes (4): display, metadata, ui, viewport

### Community 19 - "board.ts"
Cohesion: 0.17
Nodes (23): ThemePage(), Card, Subject, Theme, THEMES, answers, AnswerSet, countAnswered() (+15 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `matches/page.tsx` to `package.json`, `board.ts`, `layout.tsx`, `session.ts`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.057624113475177305 - nodes in this community are weakly interconnected._
- **Why does `drizzle-kit` connect `package.json` to `session-start.mjs`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `ci.yml` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._