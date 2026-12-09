# @danielterwiel/effect-ui-hugeicons

Hugeicons for Effect UI, the UI library that ships in the [`effect`](https://www.npmjs.com/package/effect) package as `effect/ui`: a port of [`@hugeicons/react`](https://www.npmjs.com/package/@hugeicons/react) `1.1.9`, the whole package (`HugeiconsIcon` and the `IconSvgElement` type), as a view function over icon data, with no React at run time.

> **Experimental.** Every export of `effect/ui` and `effect/ui/html` is marked `@stability experimental` in `effect` 4.2.1, and this package is built on them, so it is experimental too: a later `effect` may break it.
>
> It was tested with `effect` 4.2.1 and with no other version, so its peer dependency is exactly `4.2.1`. What you see when you add this package, without `effect@4.2.1` on the same line, to a project that has another `effect` (measured with npm 11.20.0 and bun 1.4.5, with `effect` 4.2.0 in the project):
>
> - npm, when the project's range for `effect` admits 4.2.1 (`^4.2.0`): it installs this package and moves `effect` to 4.2.1.
> - npm, when the project's range excludes 4.2.1 (an exact `4.2.0`): it stops with `ERESOLVE unable to resolve dependency tree` and names `peer effect@"4.2.1" from @danielterwiel/effect-ui-hugeicons@0.1.0`. `--force` and `--legacy-peer-deps` install it anyway, against a version it was never run with.
> - bun, with an exact `4.2.0`: it installs this package without a warning and leaves `effect` at 4.2.0. Check the version yourself.

## Install

```sh
npm install @danielterwiel/effect-ui-hugeicons effect@4.2.1 @hugeicons/core-free-icons@4.2.3
```

```sh
bun add @danielterwiel/effect-ui-hugeicons effect@4.2.1 @hugeicons/core-free-icons@4.2.3
```

ESM only. This package has no dependency besides the `effect` peer: a project that installs `@danielterwiel/effect-ui-hugeicons` and `effect@4.2.1` and nothing else has exactly those two packages in `node_modules`. The icon data is whatever package you choose, and the package never imports it: an icon is a plain array (`IconSvgElement`), so the data of any package that has that shape works. The examples use `@hugeicons/core-free-icons` 4.2.3 as that choice, which is what the tests and the comparison with the React original use; the line above installs it beside this package. Other icon packs, including the paid ones, were not tried.

## Usage

```ts
import { Effect, Layer, Schema } from "effect"
import { BrowserHost, Html } from "effect/ui/html"
import { Home01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@danielterwiel/effect-ui-hugeicons"

const App = Html.component({
  name: "App",
  model: Schema.Null,
  message: Schema.Never
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    h.header.children(
      HugeiconsIcon<never>(h, {
        icon: Home01Icon,
        size: 24,
        color: "teal",
        strokeWidth: 2,
        className: "icon",
        role: "img",
        "aria-label": "Home",
        onClick: () => {
          document.title = "Home"
          return undefined
        }
      })
    )
})

const root = document.getElementById("root")
if (root !== null) {
  Effect.runFork(Layer.launch(BrowserHost.mount(App, {}, root)))
}
```

This is a whole entry file for a page that has an element with the id `root`. It draws one icon from `@hugeicons/core-free-icons` as a 24 by 24 `svg` of two paths, teal, with a stroke width of 2, labelled "Home"; a click on it calls the handler, which sets the page title.

The block above is tested as it stands: `scripts/readme-example.test.ts`, part of `bun run check`, reads it from this file, compiles it against the declarations the package ships, runs it against the built package imported by its name, clicks the icon and looks at the result. The `<never>` is the component's message type (`Schema.Never` here); a handler that returns nothing gives TypeScript nothing to infer it from.

Without a handler or a `ref`, an icon is a plain view function call that returns the `svg` builder, so a caller may still chain `.key(...)`:

```ts
import { Home01Icon } from "@hugeicons/core-free-icons"
import type { Html } from "effect/ui/html"
import { HugeiconsIcon } from "@danielterwiel/effect-ui-hugeicons"

export const header = (h: Html.H<never>) =>
  h.header.children(
    HugeiconsIcon(h, { icon: Home01Icon, size: 16, className: "icon", style: { marginTop: 2 }, "aria-hidden": "true", focusable: "false" })
  )
```

## Exposed surface

| Export | What it is | Upstream counterpart |
| --- | --- | --- |
| `HugeiconsIcon(h, props)` | a view function: `h` is the `h` of a component's `view`. It returns the `svg` builder, so the caller may still chain `.key(...)`. | `HugeiconsIcon` |
| `IconSvgElement` | the type of the icon data | `IconSvgElement` |
| `HugeiconsIconProps<Msg>` | the props (`icon` required) | `HugeiconsIconProps` |
| `HugeiconsProps<Msg>` | the same with `icon` optional | `HugeiconsProps` |
| `IconRef`, `SvgAttributes` | the type of `ref` and of the attributes accepted besides the library's own | none |

Props, all as upstream: `icon`, `altIcon`, `showAlt`, `size`, `strokeWidth`, `absoluteStrokeWidth`, `color`, `primaryColor`, `secondaryColor`, `disableSecondaryOpacity`, `className`, `style`, every `aria-*` and `data-*`, `role`, `focusable`, `id`, `tabIndex`, and the SVG presentation attributes in React's camelCase. The defaults, the `absoluteStrokeWidth` arithmetic, the sort of two-tone elements and the `secondaryColor` colors are upstream's code, line for line.

- `ref`: an object `{ current }` or a function; it gets the `svg` after mount and `null` at unmount. It is a mount on the element, so a caller cannot also chain `.onMount(...)` on the result (an element takes one mount).
- Event handlers: `onClick`, `onDoubleClick`, `onContextMenu`, `onMouseDown`, `onMouseUp`, `onPointerDown`, `onPointerMove`, `onPointerUp`, `onPointerCancel`, `onPointerEnter`, `onPointerLeave`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`. Each is an Effect UI handler: a message, or a function of a plain payload that returns a message or `undefined`. React gives a SyntheticEvent; Effect UI gives plain data. `onPointerMove` runs on the next animation frame (the host coalesces moves).

It is a view function and not a component on purpose: it has no state, so a component would only add an instance per icon.

What is missing:

- Handlers other than the fifteen above (`onChange`, `onWheel`, `onTouch*`, `onMouseEnter`, ...): Effect UI has no such event on an svg. Use a native listener in a mount.
- `children`, `dangerouslySetInnerHTML`, `autoFocus`, `suppressHydrationWarning`: ignored (React's `children` is replaced by the icon too).
- `SvgAttributes` lists about 45 attributes; React accepts all of `SVGProps`. At run time every other name passes through; TypeScript rejects unlisted ones.
- `HugeiconsIcon` is not a JSX element.

## Known differences from @hugeicons/react

Measured on the original and the port in Chromium (the probes of an independent review) unless marked.

- A string `style` (`style: "color: red"`): React throws minified error 62; the port renders and ignores it. Not reproduced because it is an error path.
- A string number without unit (`top: "10"`): React gave `top: 10px` in a page without a doctype (quirks mode); the port dropped it. Unverified in standards mode; the value goes through a `CSSStyleDeclaration` in both.
- `xmlLang` together with `"xml:lang"`: React writes two attributes (one namespaced, one not); the port writes one (the later value), as `setAttribute` of one name does.
- `xlink*` and `xml*` attributes are written with `setAttribute("xlink:href", ...)`; React uses the XLink and XML namespaces. The attribute name in markup is the same.
- After a props change that removes every style property, React leaves an empty `style=""` on the `svg`; the port has no attribute then. They draw the same. The comparison in Chromium ignores exactly `svg[style=""]` in the scenarios where props change over time, and the generated sequences do the same.
- Because of that leftover `style=""`, the order of attributes after a series of changes can differ from React. The order after a fresh mount is the same, and `bun run oracle` checks exact `innerHTML` on every icon at every variant.
- A caller that chains `.style(...)` or `.class(...)` on the returned builder gets Effect UI's rules: `.style()` replaces the style the port wrote, `.class()` appends. Pass them as props.
- NaN, objects, arrays and bigints written as text, `cssFloat`, `!important`, `htmlFor`, `hidden` strings, `ref` and event handlers were differences once and are fixed, with characterization tests and variants in the comparison.
- Speed and size, medians of 20 runs in Chromium: the port is 5% to 11% slower on mount (first mount 6.35 ms against 6.05 ms, 1.05x; 1,000 icons 26.7 ms against 25.3 ms, 1.06x; 1,000 icons with props 29.8 ms against 26.9 ms, 1.11x) and 6% slower on update (67.6 ms against 63.5 ms for 1,000 icons and 10 changes of size, 1.06x), and its minimal consumer bundle is 67.2 kB gzip against 59.6 kB (1.13x; the ref mount pulls more of Effect UI in) ([BENCH.md][bench]).

## How it was verified

The package was checked against `@hugeicons/react` 1.1.9 on React 19.2.8, with `effect` 4.2.1, in Chromium 156.0.8078.4 and in jsdom. Every number below was measured in the [repository][repository] and is written by a script there into the report named beside it; none of those files is in the npm package.

| Check | Result | Report | Command | Clock |
| --- | --- | --- | --- | --- |
| 61 characterization tests written for this package, because upstream has none for it, run against `@hugeicons/react` 1.1.9 first and then, as a byte-identical file, against the port (`it.each` rows counted; parity counts 54) | all pass on both sides: 54 of 54 original tests ported, 0 failing, 100.0% of the lines unchanged (486 of 486); 3 more tests only in this repository (`test/style.test.ts`, `test/production.smoke.test.ts`). `bun run check` runs 480 tests in all, 480 pass, 0 fail, 0 are skipped | [PARITY.md][parity] | `bun run check`, `bun run test:original` | Fake timers in jsdom |
| The original and the port side by side in Chromium, compared after the mount and after every step: all 13,556 exports of `@hugeicons/core-free-icons` 4.2.3 (5,439 distinct objects, 5,421 distinct by content) at 16 prop variants (216,896 renderings), the 1,208 exports with an opacity, fill, transform, fill rule or a non-path tag at all 18 variants (21,744), props changed over time, 25 generated sequences of prop changes, and a click, key and ref scenario; as normalized DOM with class and style, as the serialized SVG of every icon, and as exact `innerHTML` (attribute order) for every chunk of every variant on fresh mounts | 148 hand-written scenarios and 25 generated sequences, 281 steps compared, 0 mismatches | [ORACLE.md][oracle] | `bun run oracle` | Real |
| Laws over generated histories, and mutants of `src/icon.ts`, `src/attributes.ts` and `src/style.ts` against those laws | 10 laws with 10 models, 90 tests, all pass; the laws reject 203 of 231 mutants (87.9%) and let 28 through | [LAWS.md][laws], [GAPS.md][gaps] | `bun run laws`, `bun run gap` | Fake timers in jsdom |
| Screenshots of both at the same 4 states, compared pixel by pixel | 4 pairs identical, worst difference 0.00% | [evidence/SCREENS.md][screens] | `bun run screens` | Real |
| Speed and bundle size of both, medians of 20 runs for each side | see "Known differences from @hugeicons/react" | [BENCH.md][bench] | `bun run bench` | Real |
| The usage example of this file | compiles and runs against the built package (see "Usage"). The packed package was also installed with npm into an empty project, beside `effect` 4.2.1 and `@hugeicons/core-free-icons` 4.2.3, and the example was run there from the README inside the package | none | `bun run check` | Real, in jsdom |

### Which tests are whose

- Upstream has no test for `@hugeicons/react`. `characterization/hugeicons.test.tsx` is this repository's and was run against the React original first; `test/hugeicons.test.tsx` is the same file run against the port, byte for byte but for its imports. `test/style.test.ts` and `test/production.smoke.test.ts` are port-only.
- `upstream/HugeiconsIcon.tsx` is the original's source, byte for byte, kept for reading; the port is written from it.
- `laws/*.oracle.test.ts` are this repository's laws (`@tanstack/oracles` 0.0.1).

### What the laws leave out

The 28 mutants that pass are equivalent or unobservable from the laws: attributes whose value `attrs` drops anyway, the server-rendering branch of the style code (covered by `test/style.test.ts`, which the gap check does not run), a ref swapped through a prop change, and vendor-prefix branches.

### What an independent review found

The finished package was reviewed from a fresh clone, with scenarios of the review's own against both implementations in Chromium. It found no difference for ordinary inputs, and for all 13,556 icons at the variants then compared the port equalled React. Each finding is fixed or listed:

- Fixed: NaN, objects, arrays and bigints were dropped where React writes them as text; the serialization of a few style inputs (`cssFloat`, `!important`) and a few attribute names and values (`htmlFor`, `hidden` strings) differed.
- Fixed: the claim of exact `innerHTML` (attribute order) covered 1,700 icons, not all; the markup comparison now runs on every chunk of every variant, all 13,556 icons at 16 variants.
- Fixed: the list of what is missing was partly wrong. `ref` (object and function), 14 event handler props and `HugeiconsProps` are now implemented and tested; `SvgAttributes` is described as narrower than React's `SVGProps`.
- Listed: `xmlLang` together with `"xml:lang"`, and the order of attributes after a series of prop changes (React's leftover `style=""`), each under "Known differences from @hugeicons/react".

### What is not proven

- No version of `effect` other than 4.2.1 was tried, and no version of `@hugeicons/react` other than 1.1.9.
- Every browser check ran in Chromium only.
- The icon data of the comparison is `@hugeicons/core-free-icons` 4.2.3 only; the paid packs and other packages were not tried.
- Whether the string number without unit (`top: "10"`) behaves like React in a page with a doctype was not measured.
- Server rendering is not tested.
- The usage example is run in jsdom, not in a browser.

### Running the checks

```sh
git clone https://github.com/danielterwiel/effect-ui-hugeicons
cd effect-ui-hugeicons
mise trust && mise install
bun install
bun run check
bun run check:browser
```

`bun run check` is typecheck, build, tests and parity; the build comes before the tests, so the test of the usage example runs against a fresh `dist/`. The test step runs every test and passes only when the failing tests are exactly the ones listed in `known-failing.json`; `bun run known-failing --write` rewrites the section "Upstream tests that fail" below from that file. `bun run check:browser` runs the comparison and the screenshots, one after the other, each in Chromium; they serve on `127.0.0.1` ports 4650 (comparison), 4651 (screenshots) and 4652 (bench). `dist/` is committed, so a build must leave `git status` clean.

## Upstream tests that fail

None: every test that `bun run test` runs passes, and `known-failing.json` is empty.

## Licence and attribution

MIT. [LICENSE](https://github.com/danielterwiel/effect-ui-hugeicons/blob/main/LICENSE), which is in the package, keeps upstream's text and copyright line (Copyright (c) 2025 Hugeicons) and adds the port's (Copyright (c) 2026 danielterwiel).

This is a port of [`@hugeicons/react`](https://github.com/hugeicons/hugeicons) at version 1.1.9 (no git tag; the commit that set that version is `3365154e0ae2461fbfb6249b89649127207a4f9e`). The source is not copied: the component is rebuilt on Effect UI, with upstream's arithmetic and defaults kept line for line. The icon data is not part of the package and is not copied: it is `@hugeicons/core-free-icons` (MIT) or whatever the consumer brings. [UPSTREAM.md][upstream] lists what was taken and how to check it. This package is not affiliated with Hugeicons, nor endorsed by them.

Generated with Claude Code.

[repository]: https://github.com/danielterwiel/effect-ui-hugeicons
[parity]: https://github.com/danielterwiel/effect-ui-hugeicons/blob/main/PARITY.md
[oracle]: https://github.com/danielterwiel/effect-ui-hugeicons/blob/main/ORACLE.md
[laws]: https://github.com/danielterwiel/effect-ui-hugeicons/blob/main/LAWS.md
[gaps]: https://github.com/danielterwiel/effect-ui-hugeicons/blob/main/GAPS.md
[screens]: https://github.com/danielterwiel/effect-ui-hugeicons/blob/main/evidence/SCREENS.md
[bench]: https://github.com/danielterwiel/effect-ui-hugeicons/blob/main/BENCH.md
[upstream]: https://github.com/danielterwiel/effect-ui-hugeicons/blob/main/UPSTREAM.md
