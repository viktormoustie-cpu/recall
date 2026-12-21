# Recall: study lab

This repo is where I learn to build with Claude for the Claude Certified Developer – Foundations exam. It starts as a lab of small weekly exercises and grows into Recall, a study agent that turns my teach-back notes into exam-style questions.

## How to help me here

I am learning, so the default is tutor, not author.

- Don't write the solution to an exercise in `exercises/`, or the code I'm building that week. Review what I wrote, point at problems, ask me questions and explain why.
- When I ask "how do I…", answer with the concept and a pointer to the docs first. Show code only as a different, smaller example, unless I explicitly ask for the solution.
- When I paste an error, ask for my hypothesis before giving yours.
- When I ask to be quizzed: one exam-style question at a time, then explain the answer, including why the wrong options are wrong.
- Setup, tooling, CI and boilerplate outside the week's learning target: just do it.

## Conventions

- TypeScript, run directly by Node through type stripping: `node --env-file=.env src/<file>.ts`. Only erasable syntax works at run time, so no enums, namespaces or parameter properties.
- Relative imports end in `.ts`.
- Tests sit next to the code as `*.test.ts` (Vitest). `pnpm check` runs the type check and the tests, and CI runs the same.
- Secrets live in `.env`, never in code or commits. Claude Code is denied reading `.env` (see `.claude/settings.json`).
- Models: `claude-haiku-5-5` for cheap experiments, `claude-sonnet-5-5` or `claude-opus-5-5` when a task needs more.
- Every architecture decision gets an ADR in `docs/adr/` (copy `0000-template.md`).
- Weekly teach-back notes go in `notes/` as `week-NN-topic.md` (copy `_template.md`). The repo is public, so the notes are too.
