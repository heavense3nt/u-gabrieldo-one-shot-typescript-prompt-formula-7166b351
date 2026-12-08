# One-Shot TypeScript Prompt Formula

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![GitHub repo](https://img.shields.io/badge/GitHub-repo-black)](https://github.com/heavense3nt/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/heavense3nt/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/blob/main/LICENSE)

A reusable prompt formula a developer pastes to an AI coding agent to ship a
clean, zero-bug TypeScript app in one shot. make.fun entry #498.

## The formula (790 characters)

> You are a staff TypeScript engineer. Ship [APP] — [ONE-LINE GOAL] — in one pass, production-ready, zero known bugs.
>
> HARD RULES (never break): strict mode on; no `any`, no `as` casts, no `// @ts-ignore`, no `eslint-disable`; every function fully typed, returns included; errors handled explicitly at every boundary (Result type, never a silent catch); no TODOs, stubs, or dead code; no dependency without a named reason.
>
> VERIFY BEFORE YOU SAY SHIPPED: run `npm run build`, `npm run lint`, `npm test` — all green, zero warnings. Test every public path, happy and unhappy. Paste the full output of all three commands as your receipt. Any failure: fix it, re-run all three, never claim shipped on a partial pass.
>
> REUSE: [STACK] · [FEATURES] · [DATA SOURCE]. Swap the brackets, keep the rest.

## How to run

```sh
node main.ts
```

`main.ts` writes the winning formula to `/output/entry.txt` (in the grading
sandbox) or to `./output/entry.txt` when `/output` is not writable. It needs
only Node 22+ — no dependencies, no network, no randomness.

## How the engine works

`main.ts` holds three original candidate formulas and scores each one against
the five judge criteria, most important first:

1. a reusable formula for shipping a clean, zero-bug TypeScript app in one shot;
2. concrete constraints (strict typing, no escape hatches, explicit error
   handling, tests, build + lint gate);
3. a verification loop (how the agent checks its own work, and the proof it
   must show before saying shipped);
4. reusability across projects via placeholders (`[APP]`, `[STACK]`,
   `[FEATURES]`, `[DATA SOURCE]`);
5. clarity and economy (every line earns its place, 790 of 1000 characters).

Scores: A-full 38, C-checklist 35, B-terse 32 — the full formula wins.
The pick is deterministic (highest score, first candidate wins ties), so
every run produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
