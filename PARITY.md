# Parity with the original tests

Written by `bun run parity` from `characterization/` (originals) and `test/` (port). Do not edit by hand: reasons live in `parity.overrides.json`.

Result: **PASS**

## Totals

| Measure | Count |
| --- | --- |
| Original test files | 1 |
| Original tests | 42 |
| ported (nothing but imports changed) | 42 |
| adapted (reason recorded) | 0 |
| not-applicable (reason recorded) | 0 |
| not-exposed (API named) | 0 |
| missing | 0 |
| Of the ported and adapted: skipped or todo in the original too | 0 |
| Fewer expect calls than the original, reason recorded | 0 |
| Tests only in the port | 3 |
| Original lines unchanged, files with a counterpart | 100.0% (401 of 401) |
| Problems | 0 |

## Files

| Original file | Tests | ported | adapted | not-applicable | not-exposed | missing | Only in the port | Lines unchanged | Code outside the tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `characterization/hugeicons.test.tsx` | 42 | 42 | 0 | 0 | 0 | 0 | 0 | 100.0% (401 of 401) | same |

## Support files

Original files without tests that have a counterpart in the port.

| Original file | Lines unchanged |
| --- | --- |
| `characterization/arrange.ts` | 0.0% (0 of 30) |

## Test files only in the port

| File | Tests |
| --- | --- |
| `test/production.smoke.test.ts` | 1 |
| `test/style.test.ts` | 2 |
