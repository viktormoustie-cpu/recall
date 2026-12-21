# Week 1: the Messages API by hand

Goal: see exactly what an SDK hides. No SDK, and no AI-written code for steps 2–6.

1. Copy `.env.example` to `.env` and add your API key.
2. Call the Messages API with `curl`. Find in the Messages API reference (platform.claude.com/docs): the endpoint, the required headers and the smallest valid body. Ask for one sentence explaining HTTP 429.
3. Read the response. Write down what `id`, `stop_reason` and `usage` mean.
4. Break it on purpose: a wrong key, a missing header, an unknown model name, `max_tokens` set to 1. Note the status code and error type each one returns.
5. Rewrite the call in `src/week-01/ask.ts` with `fetch`, by hand, in about 20 lines. Use `requireEnv` from `src/env.ts`.
6. Add one test for something you can check without the network. Hint: building the request body.

**Done when** you can explain every header and field without notes, and the table from step 4 is in your teach-back (`notes/week-01-…`).
