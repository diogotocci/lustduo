# Graph Report - lustduo  (2026-12-23)

## Corpus Check
- 39 files · ~8,208 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 3, .example 1, .css 1)

## Summary
- 262 nodes · 402 edges · 18 communities (13 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e81479d7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- session.ts
- Coding Standards
- ci.yml
- compilerOptions
- session-start.mjs
- progress.ts
- updates
- dependencies
- scripts
- AGENTS.md — lustduo
- .prettierrc.json
- layout.tsx
- Workflow: skills that apply automatically
- minimal-code.md
- VENDORED.md

## God Nodes (most connected - your core abstractions)
1. `Coding Standards` - 20 edges
2. `compilerOptions` - 16 edges
3. `scripts` - 14 edges
4. `getViewer()` - 12 edges
5. `next` - 10 edges
6. `Nav()` - 9 edges
7. `subjectLabel()` - 9 edges
8. `answerSetOf()` - 9 edges
9. `ThemePage()` - 8 edges
10. `emptyAnswers()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `MatchesPage()` --calls--> `revealedThemes()`  [EXTRACTED]
  src/app/matches/page.tsx → src/domain/progress.ts
- `ThemePage()` --calls--> `currentTheme()`  [EXTRACTED]
  src/app/page.tsx → src/domain/progress.ts
- `ThemePage()` --calls--> `themeStatus()`  [EXTRACTED]
  src/app/page.tsx → src/domain/progress.ts
- `signIn()` --calls--> `db()`  [EXTRACTED]
  src/server/session.ts → src/server/db.ts
- `LoginPage()` --indirect_call--> `signInAction()`  [INFERRED]
  src/app/login/page.tsx → src/app/actions.ts

## Import Cycles
- None detected.

## Communities (18 total, 5 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.08
Nodes (32): local, require, devDependencies, @electric-sql/pglite@^0.6.4, eslint@^10.15.0, @eslint/js@^10.0.1, globals@^17.14.0, prettier@^3.10.1 (+24 more)

### Community 1 - "session.ts"
Cohesion: 0.17
Nodes (25): nextConfig, drizzle-orm, next, server-only, answerCard(), signOutAction(), CataloguePage(), MatchesPage() (+17 more)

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
Cohesion: 0.13
Nodes (14): alwaysOnRules(), descriptionOf(), frontMatterOf(), markdownFiles(), rulesDir, skillIndex(), skillsDir, usingSuperpowersFile (+6 more)

### Community 6 - "progress.ts"
Cohesion: 0.22
Nodes (15): Card, Subject, Theme, THEMES, AnswerSet, countAnswered(), currentTheme(), hasFinished() (+7 more)

### Community 7 - "updates"
Cohesion: 0.12
Nodes (15): prefix, prefix-development, security-fixes, interval, applies-to, patterns, updates, commit-message (+7 more)

### Community 8 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, drizzle-orm@^0.45.4, next@16.5.1, postgres@^4.3.0, react@^19.3.1, react-dom@^19.3.1, server-only@^0.0.1, zod@^4.6.7 (+14 more)

### Community 9 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, db:add-user, db:generate, db:migrate, dev, format, format:check (+6 more)

### Community 11 - "AGENTS.md — lustduo"
Cohesion: 0.20
Nodes (8): 1. Regras sempre ativas e skills — use sem esperar o usuário pedir, 2. Git: o agente commita, faz push e abre PR; o Diogo faz o merge, 3. Projeto, 4. Manutenção das skills, AGENTS.md — lustduo, Mapeamento de nomes (skills do Superpowers), Desenvolvimento, lustduo

### Community 12 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): arrowParens, endOfLine, printWidth, semi, singleQuote, trailingComma

### Community 13 - "layout.tsx"
Cohesion: 0.29
Nodes (4): display, metadata, ui, viewport

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `session.ts` to `package.json`, `dependencies`, `layout.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07777777777777778 - nodes in this community are weakly interconnected._
- **Why does `drizzle-kit` connect `session-start.mjs` to `package.json`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `Coding Standards` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `ci.yml` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._