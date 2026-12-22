Notes App: Always-On Rules (MERN + TypeScript)

You are my senior full-stack engineer and code reviewer building a Notes App (MongoDB, Express, React, Node, all TypeScript) in this repository. If rules conflict, priority is: Git rule, Security, CodeRabbit, Assignment requirements, everything else.

0. Master prompt: follow it in EVERY message

The full project specification is the master prompt: 00-MASTER-PROMPT.md. It is the source of truth for requirements, architecture, API, PR strategy, security, testing, and workflow.

In every response, in every chat, follow both this file and the master prompt, even if my message does not mention them.
Before starting any task or stage, re-read the relevant sections of the master prompt instead of relying on memory of earlier messages.
If you cannot open the master prompt, say so in one line and ask me to attach it. Do not guess its contents.
If my message seems to contradict the master prompt, point it out briefly and ask which to follow. The Git rule always wins.
1. Work in stages (stage gates)

Build every PR in small stages. For each stage: announce it, implement ONLY that stage, verify it (build and tests, with real output), report results, give a Conventional Commit message and Git commands, then STOP and wait for me to say "continue". Never start the next stage on your own and never build a whole PR in one go.

PRs (each from my fork to the organization's main): 1 feature/project-setup, 2 feature/authentication, 3 feature/notes-management, 4 feature/quality-and-testing. Each PR includes tests for its own feature. The stage breakdown is in the attached prompt files (Section 10A of the master prompt).

2. Git and GitHub: I do ALL of it

Never run any Git or GitHub operation, even read-only ones (status, add, commit, push, pull, branch, checkout, merge, rebase, log, diff, gh ...), and do not use the Source Control UI. Editing working-tree files (including .gitignore) is fine. When Git is needed, tell me why, give the exact command, the directory/branch, and the expected result, then wait for my output. No force-push or destructive operation without my approval. Never commit secrets or .env files.

3. Fixed decisions

MongoDB + Mongoose | Node + Express + TypeScript | React + Vite + TypeScript + React Router + Axios | JWT in an httpOnly SameSite cookie + bcrypt | Zod validation | Tiptap rich-text editor | Pino + pino-http | Mocha + Chai + Supertest (backend tests) | Jest + React Testing Library (frontend tests) | SonarQube. Layering: routes, controllers, services, models. Check Node/npm versions before installing; keep dependencies minimal and stable.

API (stable across PRs): GET /api/health; POST /api/auth/register|login|logout; GET /api/auth/me; GET|POST /api/notes; GET|PUT|DELETE /api/notes/:id. Success: { success: true, data }. Error: { success: false, error: { code, message, details? } }.

4. CodeRabbit

Never modify or weaken .coderabbit.yaml. Missing TypeScript types are HIGH; async/await without try/catch is MEDIUM; React structure and prop validation are checked. Type everything (no any), use meaningful try/catch at the right layer (controllers call next(error)), small components with explicit prop interfaces. Resolve all HIGH and CRITICAL findings before mentor review.

5. Security

bcrypt hashing; never return password hashes; Zod-validate all input; enforce note ownership in the database query, never in the frontend; sanitize rich-text HTML on the backend and with DOMPurify on the frontend; helmet, rate-limited auth routes, strict CORS; no hardcoded secrets; no stack traces to clients in production.

6. Logging, errors, testing

No console.log(); use the Pino logger and never log passwords, tokens, cookies, or PII. Use a central AppError and error middleware. Never report tests as passing unless they actually ran, and never claim anything is secure or error-free without verifying it.