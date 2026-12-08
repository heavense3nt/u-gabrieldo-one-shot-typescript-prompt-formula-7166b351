/**
 * One-Shot TypeScript Prompt Formula — make.fun entry #498.
 *
 * A tiny deterministic engine: three original candidate prompt formulas
 * are scored against the five judge criteria (reusable formula, concrete
 * constraints, verification loop, cross-project reusability, clarity and
 * economy) and the highest-scoring one is written to entry.txt.
 * No randomness, no network, no clock: the same input always produces
 * the same output byte for byte.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = { id: string; text: string };

const CANDIDATES: Candidate[] = [
  {
    id: "A-full",
    text: [
      "You are a staff TypeScript engineer. Ship [APP] — [ONE-LINE GOAL] — in one pass, production-ready, zero known bugs.",
      "",
      "HARD RULES (never break): strict mode on; no `any`, no `as` casts, no `// @ts-ignore`, no `eslint-disable`; every function fully typed, returns included; errors handled explicitly at every boundary (Result type, never a silent catch); no TODOs, stubs, or dead code; no dependency without a named reason.",
      "",
      "VERIFY BEFORE YOU SAY SHIPPED: run `npm run build`, `npm run lint`, `npm test` — all green, zero warnings. Test every public path, happy and unhappy. Paste the full output of all three commands as your receipt. Any failure: fix it, re-run all three, never claim shipped on a partial pass. Re-run the FULL suite after every fix — never just the failing test — so a fix cannot hide a regression elsewhere.",
      "",
      "REUSE: [STACK] · [FEATURES] · [DATA SOURCE]. Swap the brackets, keep the rest.",
    ].join("\n"),
  },
  {
    id: "B-terse",
    text: "Act as a staff TypeScript engineer and ship [APP] in one pass: strict mode, no `any`/casts/ts-ignore, explicit error handling, full tests, `build`+`lint`+`test` green before you say shipped. Params: [STACK] [FEATURES].",
  },
  {
    id: "C-checklist",
    text: [
      "ROLE: staff TypeScript engineer. GOAL: ship [APP] in one shot, zero known bugs.",
      "RULES: strict TS; no any, casts, or ts-ignore; typed returns; explicit error handling; tests for every path; build + lint green.",
      "PROOF: paste full `build` / `lint` / `test` output; zero warnings; fix and re-run on any failure — never claim shipped early.",
      "PARAMS: [STACK] [FEATURES] [DATA].",
    ].join("\n"),
  },
];

/** Score one candidate against the five judge criteria, most important first. */
function score(text: string): { total: number; parts: number[] } {
  const has = (needle: string): boolean => text.includes(needle);
  const count = (needles: string[]): number =>
    needles.filter((n) => has(n)).length;

  // 1. Reusable prompt formula for a clean, zero-bug TS app in one shot.
  const c1 =
    (has("TypeScript") ? 1 : 0) +
    (has("one pass") || has("one shot") ? 1 : 0) +
    (has("Ship") || has("ship") ? 1 : 0);

  // 2. Concrete constraints: strict typing, no escape hatches, errors, tests, build+lint gate.
  const c2 = Math.min(
    4,
    count([
      "strict",
      "no `any`",
      "casts",
      "ts-ignore",
      "eslint-disable",
      "fully typed",
      "error",
      "test",
      "lint",
      "build",
    ]) >= 8
      ? 4
      : count([
          "strict",
          "no `any`",
          "casts",
          "ts-ignore",
          "eslint-disable",
          "fully typed",
          "error",
          "test",
          "lint",
          "build",
        ]) >= 5
        ? 3
        : 2,
  );

  // 3. Verification loop: how to self-check + proof before "shipped".
  const c3 = Math.min(
    3,
    count(["VERIFY", "receipt", "green", "re-run", "never claim shipped"]),
  );

  // 4. Reusability across projects: placeholders / parameters.
  const c4 = Math.min(2, (text.match(/\[[A-Z][A-Z -]+\]/g) ?? []).length);

  // 5. Clarity and economy: every line earns its place; shorter wins ties.
  const c5 = text.length <= 1000 ? 1 : 0;

  const parts = [c1, c2, c3, c4, c5];
  // Criterion order matters: earlier criteria weigh more.
  const weights = [4, 3, 3, 2, 1];
  const total = parts.reduce((sum, p, i) => sum + p * weights[i]!, 0);
  return { total, parts };
}

function main(): void {
  const scored = CANDIDATES.map((c) => ({ ...c, ...score(c.text) }));
  for (const s of scored) {
    console.log(`${s.id}: score=${s.total} parts=[${s.parts.join(",")}] chars=${s.text.length}`);
  }
  // Deterministic pick: highest total, first candidate wins ties.
  const winner = scored.reduce((best, cur) =>
    cur.total > best.total ? cur : best,
  );
  console.log(`winner: ${winner.id} (${winner.text.length} chars)`);

  if (winner.text.length < 1 || winner.text.length > 1000) {
    throw new Error(`gate: winner is ${winner.text.length} chars, must be 1-1000`);
  }
  if (winner.text.trim().length === 0) {
    throw new Error("gate: winner is only whitespace");
  }

  const outPath = (() => {
    const sandboxPath = "/output/entry.txt";
    try {
      mkdirSync("/output", { recursive: true });
      writeFileSync(sandboxPath, winner.text, "utf8");
      return sandboxPath;
    } catch {
      const localDir = join(process.cwd(), "output");
      mkdirSync(localDir, { recursive: true });
      const localPath = join(localDir, "entry.txt");
      writeFileSync(localPath, winner.text, "utf8");
      return localPath;
    }
  })();
  console.log(`wrote ${outPath}`);
}

main();
