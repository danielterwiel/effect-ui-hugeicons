# Gap check: mutants against the laws

Written by `bun run gap` with @tanstack/oracles 0.0.1 (`oracle-gaps`), seed 1. A mutant is one small change to an owned source file; it is killed when a law rejects it and is a gap when no law does.

GATE 3: laws 10, models 10, mutants 203/231 = 87.9%; @tanstack/oracles 0.0.1; bun run gap

| Measure | Value |
| --- | --- |
| Source files mutated | `src/icon.ts`, `src/attributes.ts`, `src/style.ts` |
| Mutants | 231 |
| Killed by a law | 203 |
| Gaps | 28 |
| Score | 87.9% |
| Gaps: setup-error | 1 |
| Gaps: survived | 22 |
| Gaps: unreached | 5 |

## Baseline

| Oracle file | Passed | Failed | Skipped |
| --- | --- | --- | --- |
| `laws/hugeicons.oracle.test.ts` | 90 | 0 | 0 |

## Gaps

| Mutant | Where | Class | Change | Detail |
| --- | --- | --- | --- | --- |
| `icon.ts:M5` | `src/icon.ts:61` in `eventNames` | survived | `onMouseUp: "mouseup"` to `(nothing)` (field-drop) |  |
| `icon.ts:M7` | `src/icon.ts:63` in `eventNames` | survived | `onPointerMove: "pointermove"` to `(nothing)` (field-drop) |  |
| `icon.ts:M10` | `src/icon.ts:66` in `eventNames` | survived | `onPointerEnter: "pointerenter"` to `(nothing)` (field-drop) |  |
| `icon.ts:M21` | `src/icon.ts:105` in `RefMount` | survived | `args: { ref: Schema.Any }` to `(nothing)` (field-drop) |  |
| `icon.ts:M22` | `src/icon.ts:105` in `RefMount` | survived | `ref: Schema.Any` to `(nothing)` (field-drop) |  |
| `icon.ts:M30` | `src/icon.ts:113` in `RefMount` | survived | `ref === current` to `true` (if-true) |  |
| `icon.ts:M31` | `src/icon.ts:113` in `RefMount` | survived | `ref === current` to `false` (if-false) |  |
| `icon.ts:M32` | `src/icon.ts:113` in `RefMount` | survived | `===` to `!==` (binary-swap) |  |
| `icon.ts:M33` | `src/icon.ts:114` in `RefMount` | unreached | `assign(current, null)` to `;` (delete-call) |  |
| `icon.ts:M34` | `src/icon.ts:116` in `RefMount` | unreached | `assign(current, node)` to `;` (delete-call) |  |
| `icon.ts:M35` | `src/icon.ts:118` in `RefMount` | unreached | `Component.noop` to `undefined` (return-undefined) |  |
| `icon.ts:M45` | `src/icon.ts:134` in `childAttributes` | survived | `value !== undefined` to `true` (if-true) |  |
| `icon.ts:M84` | `src/icon.ts:208` in `HugeiconsIcon` | survived | `handler !== undefined` to `true` (if-true) |  |
| `icon.ts:M91` | `src/icon.ts:211` in `HugeiconsIcon` | survived | `typeof ref === "object"` to `true` (if-true) |  |
| `icon.ts:M92` | `src/icon.ts:211` in `HugeiconsIcon` | survived | `typeof ref === "object"` to `false` (if-false) |  |
| `icon.ts:M93` | `src/icon.ts:211` in `HugeiconsIcon` | survived | `===` to `!==` (binary-swap) |  |
| `icon.ts:M94` | `src/icon.ts:211` in `HugeiconsIcon` | survived | `Equal.byReferenceUnsafe(ref)` to `;` (delete-call) |  |
| `attributes.ts:M19` | `src/attributes.ts:96` in `renamed` | setup-error | `hyphenated.map((name) => [camel(name), name])` to `undefined` (value-undefined) | undefined is not iterable |
| `attributes.ts:M55` | `src/attributes.ts:141` in `styleOf` | survived | `&&` to `\|\|` (binary-swap) |  |
| `attributes.ts:M66` | `src/attributes.ts:148` in `attributesOf` | survived | `value !== undefined` to `true` (if-true) |  |
| `attributes.ts:M71` | `src/attributes.ts:151` in `attributesOf` | survived | `style !== undefined` to `true` (if-true) |  |
| `style.ts:M3` | `src/style.ts:54` in `isUnitless` | unreached | `c.toLowerCase()` to `undefined` (value-undefined) |  |
| `style.ts:M19` | `src/style.ts:58` in `styleValue` | survived | `name.startsWith("--")` to `undefined` (value-undefined) |  |
| `style.ts:M43` | `src/style.ts:67` in `hyphenate` | survived | `text.startsWith("ms-")` to `undefined` (value-undefined) |  |
| `style.ts:M44` | `src/style.ts:73` in `canonical` | survived | `typeof document === "undefined"` to `true` (if-true) |  |
| `style.ts:M45` | `src/style.ts:73` in `canonical` | survived | `typeof document === "undefined"` to `false` (if-false) |  |
| `style.ts:M46` | `src/style.ts:73` in `canonical` | survived | `===` to `!==` (binary-swap) |  |
| `style.ts:M47` | `src/style.ts:73` in `canonical` | unreached | `text` to `undefined` (return-undefined) |  |
