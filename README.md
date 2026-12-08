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
| `HugeiconsIcon(h, props)` | a view function: `h` is the `h` of a component's `view`, `props` are the props below. It returns the `svg` builder, so the caller may chain `.on(...)`, `.ref(...)`, `.key(...)`, `.onMount(...)`. | `HugeiconsIcon` |
| `IconSvgElement` | the type of the icon data | `IconSvgElement` |
| `HugeiconsIconProps` | the props | `HugeiconsIconProps` |
| `SvgAttributes` | the attributes the props accept besides the library's own | `SVGAttributes` (narrowed) |

Props, all as upstream: `icon`, `altIcon`, `showAlt`, `size`, `strokeWidth`, `absoluteStrokeWidth`, `color`, `primaryColor`, `secondaryColor`, `disableSecondaryOpacity`, `className`, `style`, and every `aria-*` and `data-*`, `role`, `focusable`, `id`, `tabIndex`, and the SVG presentation attributes in React's camelCase (`strokeLinecap`, `fillRule`, `viewBox`, ...). Their defaults and the arithmetic of `absoluteStrokeWidth`, the sort of two-tone elements and the colors of `secondaryColor` are upstream's code, line for line.

It is a view function and not an Effect UI component on purpose: it has no state, so a component would only add an instance per icon.

## What is missing

- `ref` (a forwarded `ref` is React's idea): chain `.ref(Ref)` or `.onMount(...)` on what `HugeiconsIcon` returns.
- Event handler props (`onClick`, ...): chain `.on("click", message)` on what it returns. Props that are functions are dropped.
- `children`, `dangerouslySetInnerHTML`, `autoFocus`, `suppressHydrationWarning`: not attributes in React either; ignored.
- `style` takes an object, as in React, but the port writes it through a scratch `CSSStyleDeclaration` when `document` exists, so the attribute text is the browser's own serialization. Without a `document` (server rendering) it writes `name:value;` pairs.
- The `HugeiconsProps` and `SVGAttributes` types of upstream, and the `default` export, are not exported.

## Known differences

- After a props change that removes every style property, React leaves an empty `style=""` attribute on the `svg`; the port has no `style` attribute then. They draw the same. The oracle ignores exactly `svg[style=""]` on that account.
- On a props change React keeps the position of an attribute in the element's attribute list, and so does Effect UI; because of the leftover `style=""` above, the order of attributes after a series of changes can differ. The order after a fresh mount is the same, which `bun run oracle` checks on `innerHTML`.
- A caller that chains `.style(...)` or `.class(...)` on the returned builder gets Effect UI's rules: `.style()` replaces the style the port wrote, `.class()` appends. Pass them as props instead.
- `xlinkHref` and the other `xlink*` and `xml*` attributes are written with `setAttribute("xlink:href", ...)`, React uses the XLink namespace. The attribute name in markup is the same.

## Proof

Every number below is written by a script in this repository; the command is in the report it names.

| Gate | Report | Command |
| --- | --- | --- |
| 1. Characterization tests, same premise | [PARITY.md](PARITY.md) | `bun run check` |
| 2. The React original as the oracle, in Chromium | [ORACLE.md](ORACLE.md) | `bun run oracle` |
| 3. Laws, models, mutants | [LAWS.md](LAWS.md), [GAPS.md](GAPS.md) | `bun run laws`, `bun run gap` |
| 4. Screenshots of both, same states | [evidence/SCREENS.md](evidence/SCREENS.md) | `bun run screens` |
| 5. Performance | [BENCH.md](BENCH.md) | `bun run bench` |
