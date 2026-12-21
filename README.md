# Recall

A study lab for the Claude Certified Developer – Foundations exam that grows into **Recall**: an agent that turns my weekly teach-back notes into exam-style questions, grades my answers and steers me to my weakest domains.

## Status

Week 0: scaffold only. Nothing calls Claude yet.

## Run it

Requires Node 26 (see `.nvmrc`) and pnpm.

```bash
pnpm install
cp .env.example .env   # then add your API key
pnpm check             # type check and tests
```

Run any script with `node --env-file=.env src/<file>.ts`.

## Layout

| Path | What lives there |
| --- | --- |
| `src/` | Code, with tests beside it as `*.test.ts` |
| `exercises/` | One brief per week; solutions are written by hand in `src/` |
| `notes/` | Weekly teach-back notes, later the agent's input |
| `docs/adr/` | Architecture decision records |
| `CLAUDE.md` | How Claude Code helps in this repo: tutor, not author |

## Roadmap

| Phase | Weeks | Milestone |
| --- | --- | --- |
| 1. Foundations | 1–4 | The Messages API by hand, tests in CI |
| 2. Claude API | 5–7 | Streaming CLI with retries, prompt caching, a token and cost log |
| 3. Prompts, tools, MCP | 9–11 | Schema-validated questions, a tool-use loop, an MCP server over `notes/` |
| 4. Agents | 12–13 | Study agent on the Agent SDK with a grader subagent |
| 5. Evals, security | 16–17 | Eval suite in CI, prompt-injection defence |
