# Gap check: mutants against the laws

Written by `bun run gap` with @tanstack/oracles 0.0.1 (`oracle-gaps`), seed 1. A mutant is one small change to an owned source file; it is killed when a law rejects it and is a gap when no law does.

GATE 3: laws 9, models 9, mutants 156/170 = 91.8%; @tanstack/oracles 0.0.1; bun run gap

| Measure | Value |
| --- | --- |
| Source files mutated | `src/icon.ts`, `src/attributes.ts`, `src/style.ts` |
| Mutants | 170 |
| Killed by a law | 156 |
| Gaps | 14 |
| Score | 91.8% |
| Gaps: setup-error | 1 |
| Gaps: survived | 11 |
| Gaps: unreached | 2 |

## Baseline

| Oracle file | Passed | Failed | Skipped |
| --- | --- | --- | --- |
| `laws/hugeicons.oracle.test.ts` | 81 | 0 | 0 |

## Gaps

| Mutant | Where | Class | Change | Detail |
| --- | --- | --- | --- | --- |
| `icon.ts:M10` | `src/icon.ts:72` in `childAttributes` | survived | `value !== undefined` to `true` (if-true) |  |
| `attributes.ts:M18` | `src/attributes.ts:95` in `renamed` | setup-error | `hyphenated.map((name) => [camel(name), name])` to `undefined` (value-undefined) | undefined is not iterable |
| `attributes.ts:M22` | `src/attributes.ts:127` in `attributeValue` | survived | `value === null \|\| value === undefined` to `false` (if-false) |  |
| `attributes.ts:M23` | `src/attributes.ts:127` in `attributeValue` | survived | `\|\|` to `&&` (binary-swap) |  |
| `attributes.ts:M36` | `src/attributes.ts:130` in `attributeValue` | survived | `typeof value === "boolean"` to `true` (if-true) |  |
| `attributes.ts:M53` | `src/attributes.ts:140` in `styleOf` | survived | `&&` to `\|\|` (binary-swap) |  |
| `attributes.ts:M64` | `src/attributes.ts:147` in `attributesOf` | survived | `value !== undefined` to `true` (if-true) |  |
| `attributes.ts:M69` | `src/attributes.ts:150` in `attributesOf` | survived | `style !== undefined` to `true` (if-true) |  |
| `style.ts:M3` | `src/style.ts:54` in `isUnitless` | unreached | `c.toLowerCase()` to `undefined` (value-undefined) |  |
| `style.ts:M35` | `src/style.ts:66` in `hyphenate` | survived | `text.startsWith("ms-")` to `undefined` (value-undefined) |  |
| `style.ts:M36` | `src/style.ts:72` in `canonical` | survived | `typeof document === "undefined"` to `true` (if-true) |  |
| `style.ts:M37` | `src/style.ts:72` in `canonical` | survived | `typeof document === "undefined"` to `false` (if-false) |  |
| `style.ts:M38` | `src/style.ts:72` in `canonical` | survived | `===` to `!==` (binary-swap) |  |
| `style.ts:M39` | `src/style.ts:72` in `canonical` | unreached | `text` to `undefined` (return-undefined) |  |
