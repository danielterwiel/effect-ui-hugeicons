# effect-ui-hugeicons

The Effect UI counterpart of `@hugeicons/react` 1.1.9: `HugeiconsIcon` and the `IconSvgElement` type, as a view function over the icon data of `@hugeicons/core-free-icons`.

| | |
| --- | --- |
| Derived from | `@hugeicons/react` 1.1.9 (commit in [UPSTREAM.md](UPSTREAM.md)) |
| Kind | **port**: the whole package (one component, one type) rebuilt on Effect UI |
| Tests | **characterization tests written for this port**, first run against the React original, because upstream has none for this package. They are not upstream's. |
| Runs on | `effect` 4.2.1 (peer dependency). No React at run time. |

## Install

Nothing is published to npm. Install from the repository URL at a commit:

```sh
bun add github:danielterwiel/effect-ui-hugeicons#<commit> @hugeicons/core-free-icons@4.2.3 effect@4.2.1
```

```ts
import { Home01Icon } from "@hugeicons/core-free-icons"
import { Html } from "effect/ui/html"
import { HugeiconsIcon } from "effect-ui-hugeicons"

const Header = Html.component({ name: "Header", model: Schema.Null, message: Schema.Never }).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    h.header.children(
      HugeiconsIcon(h, { icon: Home01Icon, size: 16, className: "icon", style: { marginTop: 2 }, "aria-hidden": "true", focusable: "false" })
    )
})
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

## What is missing

- Handlers other than the fifteen above (`onChange`, `onWheel`, `onTouch*`, `onMouseEnter`, ...): Effect UI has no such event on an svg. Use a native listener in a mount.
- `children`, `dangerouslySetInnerHTML`, `autoFocus`, `suppressHydrationWarning`: ignored (React's `children` is replaced by the icon too).
- `SvgAttributes` lists about 45 attributes; React accepts all of `SVGProps`. At run time every other name passes through; TypeScript rejects unlisted ones.
- `HugeiconsIcon` is not a JSX element.

## Upstream tests that fail

None: every test that `bun run test` runs passes, and `known-failing.json` is empty.

## Known differences

Measured on the original and the port in Chromium (the review's probes, `review-effect-ui-hugeicons.md`) unless marked.

- A string `style` (`style: "color: red"`): React throws minified error 62; the port renders and ignores it. Not reproduced because it is an error path.
- A string number without unit (`top: "10"`): React gave `top: 10px` in a page without a doctype (quirks mode); the port dropped it. Unverified in standards mode; the value goes through a `CSSStyleDeclaration` in both.
- `xmlLang` together with `"xml:lang"`: React writes two attributes (one namespaced, one not); the port writes one (the later value), as `setAttribute` of one name does.
- `xlink*` and `xml*` attributes are written with `setAttribute("xlink:href", ...)`; React uses the XLink and XML namespaces. The attribute name in markup is the same.
- After a props change that removes every style property, React leaves an empty `style=""` on the `svg`; the port has no attribute then. They draw the same. The oracle ignores exactly `svg[style=""]` in the scenarios where props change over time, and the generated sequences do the same.
- Because of that leftover `style=""`, the order of attributes after a series of changes can differ from React. The order after a fresh mount is the same, and `bun run oracle` checks exact `innerHTML` on every icon at every variant.
- A caller that chains `.style(...)` or `.class(...)` on the returned builder gets Effect UI's rules: `.style()` replaces the style the port wrote, `.class()` appends. Pass them as props.
- Fixed in this round, with characterization tests and oracle variants: NaN, objects, arrays and bigints written as text, `cssFloat`, `!important`, `htmlFor`, `hidden` strings, `ref`, event handlers.

## Numbers

- Gate 1: 61 characterization tests (`it.each` rows counted; 54 counted by parity), run against `@hugeicons/react` 1.1.9 first, then the byte-identical file against the port. `test/style.test.ts` and `test/production.smoke.test.ts` are port-only.
- Gate 2: all 13,556 exports of `@hugeicons/core-free-icons` 4.2.3 (5,439 distinct objects, 5,421 distinct by content) at 16 prop variants (216,896 renderings), the 1,208 exports with an opacity, fill, transform, fill rule or a non-path tag at all 18 variants (21,744), props changed over time, 25 generated sequences of prop changes, and a click, key and ref scenario: compared as normalized DOM with class and style, as the serialized SVG of every icon, and as exact `innerHTML` (attribute order) for every chunk of every variant on fresh mounts. See ORACLE.md for the mismatch count.
- Gate 3: 10 laws, 10 models, 203 of 231 mutants killed (87.9%). Survivors are equivalent or unobservable from the laws: attributes whose value `attrs` drops anyway, the server-rendering branch of the style code (covered by `test/style.test.ts`, which the gap check does not run), a ref swapped through a prop change, and vendor-prefix branches.
- Gate 5: the port is 5% to 11% slower on mount and 6% slower on update, and its minimal consumer bundle is 67.2 kB gzip against 59.6 kB (the ref mount pulls more of Effect UI in). See [BENCH.md](BENCH.md).

Commit messages of this repository end with the line `Generated with Claude Code`.

## Proof

Every number below is written by a script in this repository; the command is in the report it names.

| Gate | Report | Command |
| --- | --- | --- |
| 1. Characterization tests, same premise | [PARITY.md](PARITY.md) | `bun run check` |
| 2. The React original as the oracle, in Chromium | [ORACLE.md](ORACLE.md) | `bun run oracle` |
| 3. Laws, models, mutants | [LAWS.md](LAWS.md), [GAPS.md](GAPS.md) | `bun run laws`, `bun run gap` |
| 4. Screenshots of both, same states | [evidence/SCREENS.md](evidence/SCREENS.md) | `bun run screens` |
| 5. Performance | [BENCH.md](BENCH.md) | `bun run bench` |
