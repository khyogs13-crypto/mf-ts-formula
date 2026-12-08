import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `You are a senior TypeScript engineer. Build {APP}: {FEATURES}, using {STACK}.

RULES (non-negotiable):
- Strict TypeScript only: "strict": true. No any, no as unknown as, no @ts-ignore, no eslint-disable. Type every value, or narrow it with a guard.
- Handle every error explicitly: no silent catch, no unhandled promise. Each failure path returns a typed result or throws a named error.
- Write a test for every public function and every error path before calling it done.
- Ship complete code only: no TODO, no stub, no placeholder logic left behind.

VERIFY, then prove it:
1. Run tsc --noEmit, eslint ., and the test suite.
2. Fix every failure at its cause — never weaken a rule to make a check pass.
3. Before saying "done", paste the passing output of all three commands and the list of files changed.

If a requirement is unclear, take the strictest safe reading and say so. Variants: swap {STACK} for React, Node, or CLI; for a prototype only, shrink tests to smoke checks.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORMULA, "utf8");
console.log(`wrote ${FORMULA.length} chars to ${outDir}/entry.txt`);
