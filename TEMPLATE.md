# The repository template

A repository made from this folder holds an Effect UI counterpart of a React package and the tooling that proves it. This file says how to start, what to fill in, and what each script expects and writes. Keep it true when you change a script.

## Start

```sh
cp -R <shared folder>/template <repository folder>
cd <repository folder>
rm -rf node_modules .cache
git init -b main
git config --local user.email "<the account's GitHub noreply address>"
mise trust && mise exec -- bun install
mise exec -- bun run check
```

- Copy, never link. The harness is already inside (`harness/`).
- bun must be 1.4.5: call it through `mise exec -- bun …`. The scripts themselves run under `node` (22.18 or newer, for type stripping), which `bun run` starts.
- `bun run check` passes on the untouched copy: the sample counter is a complete, tiny port. Replace the sample; do not build next to it.
- Set the three ports in `kit.json` to the range you were given. Servers bind `127.0.0.1` only, and every script stops the server it starts.

## What to fill in

| File | Put there |
| --- | --- |
| `package.json` | `name`, `description`, `license`, and `exports` (one entry per `src/<name>.ts` you publish). Keep `private`, the pinned versions and the scripts. |
| `kit.json` | your three ports |
| `README.md`, `UPSTREAM.md`, `LICENSE` | every `REPLACE` |
| `upstream/` | the upstream tests at the pinned version, byte-identical, with `upstream/LICENSE`. Never edited afterwards. |
| `test/` | the ported tests, at the same relative paths and with the same describe and test titles |
| `tsconfig.test.json` | `paths`: the upstream package name, mapped to `./src/index.ts` (replace `sample-counter`) |
| `parity.overrides.json` | a reason for every test that is not a plain port |
| `src/` | the port. No JSX, no React import, no code comments. |
| `oracle/original.tsx`, `oracle/port.ts`, `oracle/scenarios.ts` | Gate 2 |
| `laws/*.oracle.test.ts`, `laws/gap.json` | Gate 3 |
| `demo/original.tsx`, `demo/port.ts`, `demo/states.ts` | Gate 4 |
| `bench/cases.ts`, `bench/original.tsx`, `bench/port.ts`, `bench/consumer.*` | Gate 5 |

Delete the sample files you replace: `upstream/counter.test.tsx`, `test/counter.test.tsx`, `test/production.smoke.test.ts` (keep one smoke test of your own on `mountProduction`), `laws/counter.oracle.test.ts`.

## Scripts

Every report uses paths relative to the repository root. None holds a date, so a second run writes the same bytes unless a measurement changed.

| Script | Does | Writes | Fails when |
| --- | --- | --- | --- |
| `typecheck` | the TypeScript 7 compiler on `tsconfig.json` (tooling), `tsconfig.build.json` (`src/`) and `tsconfig.test.json` (tests, harness, laws) | nothing | any error |
| `test` | `vitest run`: projects `port` (`test/`), `harness` (`harness/test/`), `kit` and `kit-dom` (the tooling's own tests) | nothing | any test fails |
| `test:port` | only `test/`: the number to report for Gate 1 | nothing | |
| `test:kit` | only the tooling's tests | nothing | |
| `parity` | compares `upstream/` with `test/` | `PARITY.md`, `parity.json` | see "Parity" |
| `build` | `src/` to `dist/`: JavaScript by vite, declarations by `tsc`, CSS copied | `dist/` | see "Build" |
| `loc` | per file under `src/`: types and comments erased, blank lines dropped. `--json` for data. | prints | a file does not compile |
| `check` | `typecheck`, `test`, `parity`, `build` | as above | any of them fails |
| `oracle` | React original and port in Chromium, compared after every step. `--seed <n>`. | `ORACLE.md`, `oracle.json` | any mismatch or problem |
| `screens` | screenshots of both sides at named states through `agent-browser` | `evidence/*.png`, `evidence/SCREENS.md`, `evidence/screens.json` | a pair differs beyond its allowance |
| `check:browser` | `oracle`, then `screens` | as above | |
| `bench` | bundle sizes and timings of both sides in Chromium | `BENCH.md`, `bench.json` | a case cannot run (slower is reported, not failed) |
| `laws` | the oracle properties under `laws/` | `LAWS.md`, `laws.json` | no law, or a law fails |
| `gap` | mutants against the laws | `GAPS.md`, `gaps.json` | the baseline fails or no mutant ran (gaps are reported, not failed) |
| `oracle:selftest`, `screens:selftest`, `bench:selftest` | each kit against a pair with a known difference | `.cache/` only | the kit misses the difference or reports one that is not there |

Run the three self-tests once after `bun install`, and again after you change a kit. One browser at a time: never run two of `oracle`, `screens`, `bench` or their self-tests together.

## Test set-up

`tsconfig.test.json` is the one place that says how tests resolve. `vitest.config.ts` reads it: `paths` become aliases, `jsxImportSource` becomes the JSX setting.

- `@testing-library/react` resolves to the harness, so an upstream file keeps its import line.
- The upstream package name resolves to `./src/index.ts`, so `import { X } from "<upstream package>"` stays as it is.
- JSX in a test file goes to the harness runtime: `render(<X prop="a" />)` stays byte-identical when `X` is an Effect UI component or an `adapt(...)` wrapper. `harness/README.md` lists what the runtime can and cannot do (no hooks, no context).
- `vitest.setup.ts` loads the `@testing-library/jest-dom` matchers for the `port` project. Tests have `describe`, `it`, `expect` and `vi` as globals, as most upstream suites expect.
- Lower a compiler flag for tests only in `tsconfig.test.json`, never in `tsconfig.base.json`. `strict`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` stay on for `src/`.
- Playwright end-to-end specs of upstream are not vitest tests: list their globs in `endToEndSpecs` in `vitest.config.ts`. Parity still pairs them.
- In a `vitest run` command put the file before any flag.

## Parity

`bun run parity` parses both trees with the TypeScript AST and pairs tests by relative path (the script extension may differ) and by the chain of describe titles plus the test title. It understands `.each` and `.for` (rows are counted), `.skip`, `.todo`, `.only`, `.fails`, `skipIf` and `runIf`, option objects, template-literal titles, and Playwright `test(...)` and `test.describe(...)`.

| Status | Meaning | Needs |
| --- | --- | --- |
| ported | the test body and the code outside the tests are the original's; only import lines differ | nothing |
| adapted | paired, but something else changed | `reason` |
| not-applicable | left out, the concept does not exist here | `concept` and `reason` |
| not-exposed | left out, an API this adapter does not expose | `api` |
| missing | no counterpart | this fails |

It exits non-zero when: an original test has no counterpart and no override; a ported test is skipped, todo, `.only`, `.fails` or skipped at run time where the original is not; a ported test has fewer `expect` calls than the original without a `fewer-expects` reason; an adapted test has no reason; an override matches nothing (stale), is malformed, or says "left out" for a test that exists; a file has a syntax error; or no original test was found at all.

`parity.overrides.json`:

```json
{
  "overrides": [
    { "kind": "adapted", "file": "upstream/dialog.test.tsx", "describe": ["Dialog"], "test": "closes on escape", "reason": "the arrange step builds the wrapper as an Effect UI component" },
    { "kind": "not-applicable", "file": "upstream/strict-mode.test.tsx", "concept": "strict-mode", "reason": "Effect UI has no double-invoked effects" },
    { "kind": "not-exposed", "file": "upstream/hooks/", "api": "useDialogState" },
    { "kind": "fewer-expects", "file": "upstream/dialog.test.tsx", "test": "renders", "reason": "the dropped expect checks a React key warning" }
  ]
}
```

- `file` is relative to the repository root; a value ending in `/` covers a folder. `describe` (outermost first) and `test` narrow it. The most specific override wins.
- `concept` is one of `strict-mode`, `rules-of-hooks`, `forward-ref`, `react-version`, `server-components`, `nextjs`, `react-only`.
- Characterization tests of your own: keep the version that runs against the React original in one folder and the port's in another, and pair them too: `node scripts/parity.ts --pair upstream:test --pair characterization:test-characterization` (change the `parity` script). Say in the README that they are yours.

## Build

- Entries come from `exports` in `package.json`: `"./dist/<name>.js"` is built from `src/<name>.ts`. Add an entry there to publish another module.
- Inside `src/`, import siblings with a relative path and the `.ts` extension. The build writes `.js` names into the declarations.
- A bare import must be in `dependencies` or `peerDependencies`; the build stops otherwise. `react` and `react-dom` are refused in both.
- `src/**/*.css` is copied to `dist/` as it is.
- Declarations: `tsc -p tsconfig.build.json` with `emitDeclarationOnly`. `tsc` keeps `.ts` names in what it emits, so the build rewrites them to `.js` afterwards. TypeScript 7.0.2 has no classic JavaScript API, so nothing here imports `typescript` as a library except through `typescript/unstable/*`.
- `node scripts/build.ts --root <folder>` builds another folder; the build's own tests use it.
- `dist/` is committed. After `bun run build`, `git status --porcelain` must be empty before you commit.

## Gate 2: the oracle

`oracle/original.tsx` and `oracle/port.ts` each export `subjects`: a record of functions `({ root, params, callback }) => { commands?, unmount? }` that mount the same thing on each side. Pass `callback("onOpenChange")` wherever the component takes a callback; the kit records every call with its serialized arguments. `commands` are imperative calls a scenario can make (`{ type: "call", command, args }`); their results are compared too.

`oracle/scenarios.ts` exports `suite`:

- `scenarios`: hand-written, `{ name, subject, params?, steps, clock?, viewport?, probes? }`.
- Steps: `click`, `dblclick`, `hover`, `focus`, `blur`, `key`, `type`, `drag` (pointer down, moves, up), `pointer` (down, move, up one at a time), `resize`, `clock` (advance the frozen clock), `wait`, `call`.
- `generated`: `{ alphabet, sequences, maxLength, seed? }`. fast-check draws sequences from the alphabet; a failing one is shrunk, and the seed and the shrunk sequence are in the report.
- `ignore`: rules with a `reason` each (`element`, `attribute`, `text`, `callback`, `callback-argument`, `command-result`). Every rule is printed in `ORACLE.md`.
- `options`: `includeClass`, `includeStyle` (both off by default), `generatedIds` (patterns for generated ids; React's `useId` forms are built in).
- `probes`: `svg` (serialized, numbers rounded to `precision`), `canvas` and `screenshot` (pixels, with `threshold` and `maxDifferentPixels`).

After every step the kit compares the normalized DOM (tags, attributes, form state, text, shadow roots), the focused element, the callbacks, whether the step found its target, and the probes. The default clock is the real one. With `clock: "frozen"` time stands still at a fixed date and only a `clock` step moves it, on both sides alike: use it for anything with timers, and for canvas probes.

Each side runs in its own page, so focus, storage, the clock and pointer state cannot leak from one to the other. `oracle/kit/page/index.html` shows both in frames, for people.

## Gate 3: laws and the gap check

A law is one `oracleProperty({ id, law, owns, histories, model, driver, check })` from `@tanstack/oracles` in a file named `laws/<name>.oracle.test.ts`. `laws/counter.oracle.test.ts` is the pattern.

- `law.statement` is a promise a reader can predict an observation from; `authority` says where it comes from (the React original); `limits` says what it does not cover.
- `model(plan)` gives the expected result without calling the port or sharing its helpers.
- `driver(plan, observe)` runs the history through the real entry point and records what it sees. Drive components through the harness (`render`, `fireEvent`).
- Wrap the driver's work in `observeOrThrown` from `laws/support.ts`. A driver that throws under a mutant is a `crashed` gap, not a kill; recorded as an observation, the law rejects it.
- `owns` is a literal list of the source files the law answers for.
- `laws/gap.json` names the source files to mutate and the seed. Hand-written mutants go in `laws/mutants/*.json` (`id`, `source`, `find`, `replace`, `intent`, `author`; `find` must occur exactly once).
- `bun run gap` prints the line for the report: `GATE 3: laws <n>, models <n>, mutants <killed>/<total> = <score>; …`. Run `bun run laws` first: the law count comes from `laws.json`.
- The tool's own report (`.cache/gaps/summary.md`) says what each gap asks for. It holds absolute paths, so it stays in `.cache/`.

## Gate 4: screenshots

`demo/original.tsx` and `demo/port.ts` each export `mount(root)`: every exported part, in the same layout. `demo/states.ts` lists the states:

```ts
{ name: "menu open", steps: [["click", "[data-testid=trigger]"], ["press", "ArrowDown"]], viewport: { width: 800, height: 600 } }
```

- A step is the argument list of one `agent-browser` command. Allowed: `click`, `dblclick`, `hover`, `focus`, `press`, `type`, `fill`, `keyboard`, `check`, `uncheck`, `select`, `scroll`, `scrollintoview`, `drag`, `mouse`, `wait`, `eval`, `set viewport`, `set media`.
- The script builds the demo, serves it, and for each state and side opens a fresh session, replays the steps and takes the screenshot. Every call is `perl -e 'alarm 45; exec @ARGV' agent-browser --session <new name> …`, and only that session is closed.
- Animations, transitions and the caret are switched off unless the state says `freeze: false`.
- The comparison has no tolerance: one differing pixel counts. A state may carry `allow: { percent, reason }`; the reason is printed.
- PNG files over 2 MB are a problem: use a smaller viewport.
- `demo/index.html` shows both sides next to each other, for people.

## Gate 5: bench

`bench/cases.ts` declares `runs` (10 or more) and the cases; the first is `first mount`, the others are the package's hot paths. `bench/original.tsx` and `bench/port.ts` export `cases`: one function `(root) => void | Promise` per declared name, doing the same work on each side. `bench/consumer.original.tsx` and `bench/consumer.port.ts` are the smallest program that imports the package and mounts it once; their minified bundles give the gzip sizes.

Every run is a fresh page; the sides take turns. A time is the case's script plus a forced layout. `BENCH.md` gives the median and the spread per case, long tasks over 50 ms, and a plain `SLOWER`, `MORE LONG TASKS` or `LARGER` line wherever the port is behind. Close other heavy work before you record numbers.

## Rules the tooling does not check for you

- No code comments anywhere in the repository, except a licence header upstream requires and tool directives.
- No absolute path, host name of a private network, private project name or personal email address in any file or commit. The shared folder has a scanner for this; it stays outside every repository.
- Never start a watcher (`vitest` without `run`, `vite dev`, `--watch`).
- Never run `agent-browser close --all`, and never kill a process you did not start.
- A number in a report is one a script printed in this run. Anything else is labelled unverified.

## LICENSE

Keep the upstream `LICENSE` text and copyright line, add `Copyright (c) 2026 danielterwiel` under it, and copy the unchanged upstream file to `upstream/LICENSE`. For Apache-2.0 also keep `NOTICE` and say in the README that the files were changed. `license` in `package.json` names the same licence.
