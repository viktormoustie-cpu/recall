# 0001. TypeScript run directly by Node, tested with Vitest

- Status: Accepted
- Date: 2026-12-21

## Context

The lab needs one language for 19 weeks. Vantage is TypeScript, Anthropic ships first-class SDKs for TypeScript and Python, and the exam accepts either. Setup time should go to learning, not tooling.

## Decision

TypeScript, run directly by Node 26 through its built-in type stripping, with pnpm for packages and Vitest for tests. No build step.

## Alternatives considered

- Python: a first-class SDK too, but a second language would split attention from Vantage.
- tsx or ts-node: an extra dependency that Node no longer needs for erasable TypeScript.
- A bundler or build step: nothing here ships to a browser.

## Consequences

- Only erasable syntax works at run time: no enums, namespaces or parameter properties.
- Relative imports must end in `.ts`.
- Node does not check types, so `tsc --noEmit` is the type check, in `pnpm check` and in CI.
