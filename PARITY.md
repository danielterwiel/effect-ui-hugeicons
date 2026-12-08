# Parity with the original tests

Written by `bun run parity` from `characterization/` (originals) and `test/` (port). Do not edit by hand: reasons live in `parity.overrides.json` and `known-failing.json`.

Result: **PASS**

## Totals

| Measure | Count |
| --- | --- |
| Original test files | 1 |
| Original tests | 54 |
| ported (nothing but imports changed) | 54 |
| adapted (reason recorded) | 0 |
| not-applicable (reason recorded) | 0 |
| not-exposed (API named) | 0 |
| missing | 0 |
| failing (listed in known-failing.json) | 0 |
| Entries in known-failing.json | 0 |
| Entries in known-failing.json that match no original test | 0 |
| Of the ported and adapted: skipped or todo in the original too | 0 |
| Fewer expect calls than the original, reason recorded | 0 |
| Tests only in the port | 3 |
| Original lines unchanged, files with a counterpart | 100.0% (486 of 486) |
| Problems | 0 |

## Files

| Original file | Tests | ported | adapted | not-applicable | not-exposed | missing | failing (listed) | Only in the port | Lines unchanged | Code outside the tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `characterization/hugeicons.test.tsx` | 54 | 54 | 0 | 0 | 0 | 0 | 0 | 0 | 100.0% (486 of 486) | same |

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
