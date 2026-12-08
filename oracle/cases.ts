import * as data from "@hugeicons/core-free-icons"

export const allNames: ReadonlyArray<string> = Object.keys(data)

export const iconOf = (name: string): ReadonlyArray<readonly [string, { readonly [key: string]: string | number }]> => {
  const icon = (data as Record<string, unknown>)[name]
  if (!Array.isArray(icon)) throw new Error(`no icon named ${name}`)
  return icon as never
}

export interface Grid {
  readonly from: number
  readonly to: number
  readonly variant: string
  readonly subset?: "features"
}

const hasFeature = (icon: ReturnType<typeof iconOf>): boolean =>
  icon.some(
    ([tag, attrs]) =>
      tag !== "path" ||
      attrs.opacity !== undefined ||
      attrs.fill !== undefined ||
      attrs.transform !== undefined ||
      attrs.fillRule !== undefined ||
      attrs.stroke === undefined
  )

export const featureNames: ReadonlyArray<string> = allNames.filter((name) => hasFeature(iconOf(name)))

export const namesOf = (grid: Grid): ReadonlyArray<string> => (grid.subset === "features" ? featureNames : allNames).slice(grid.from, grid.to)

export type Props = Readonly<Record<string, unknown>>

export const variants: Readonly<Record<string, Props>> = {
  plain: {},
  size16: { size: 16 },
  sizeText: { size: "1.5em", className: "icon x1a2b" },
  accessible: { size: 20, "aria-hidden": "true", focusable: "false", role: "img", "aria-label": "Icon", "data-slot": "icon" },
  stroke: { strokeWidth: 2 },
  strokeAbsolute: { size: 12, strokeWidth: 1.5, absoluteStrokeWidth: true },
  colors: { color: "tomato", secondaryColor: "gold" },
  primary: { primaryColor: "navy", secondaryColor: "teal", disableSecondaryOpacity: true, strokeWidth: 1 },
  styled: { className: "c", style: { marginTop: 4, opacity: 0.5, zIndex: 3, lineHeight: 1.5, width: "2rem", "--accent": "red", color: "blue", top: 0 } },
  alt: { showAlt: true, altIconName: "Home01Icon" },
  altHidden: { showAlt: false, altIconName: "Home01Icon", size: 18 },
  booleans: { "aria-hidden": true, "aria-busy": false, "data-on": true, "data-off": false, focusable: false, hidden: true, draggable: false },
  overrides: { fill: "red", viewBox: "0 0 48 48", width: 10, height: "3em", strokeLinecap: "square", strokeLinejoin: "bevel", fillRule: "evenodd", pointerEvents: "none" },
  html: {
    tabIndex: 0,
    spellCheck: false,
    translate: "no",
    lang: "en",
    dir: "rtl",
    draggable: true,
    contentEditable: false,
    xmlLang: "en",
    xlinkHref: "#x",
    crossOrigin: "anonymous",
    itemScope: true,
    "data-n": 0,
    "aria-valuenow": 0,
    suppressHydrationWarning: true
  },
  nan: { size: "2em", strokeWidth: 1, absoluteStrokeWidth: true, "data-nan": "$NaN" },
  objects: { "data-o": { a: 1 }, "data-a": [1, 2], "data-b": "$10n", htmlFor: "x", hidden: "until-found" },
  cssFloat: { style: { cssFloat: "left", color: "red !important", top: 1 } },
  everything: {
    size: 14,
    strokeWidth: 1.25,
    absoluteStrokeWidth: true,
    primaryColor: "purple",
    secondaryColor: "orange",
    className: "a b",
    style: { color: "red", margin: 2 },
    "aria-label": "all",
    role: "img",
    "data-x": 1,
    tabIndex: -1,
    id: "icon"
  }
}

export const variantNames: ReadonlyArray<string> = Object.keys(variants)

const revive = (value: unknown): unknown => (value === "$NaN" ? Number.NaN : value === "$10n" ? BigInt(10) : value)

export const propsOf = (variant: string): Props => {
  const found = variants[variant]
  if (found === undefined) throw new Error(`no variant named ${variant}`)
  const { altIconName, ...revived } = found
  const rest = Object.fromEntries(Object.entries(revived).map(([name, value]) => [name, revive(value)]))
  return typeof altIconName === "string" ? { ...rest, altIcon: iconOf(altIconName) } : rest
}
