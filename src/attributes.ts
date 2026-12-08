import { styleText, type StyleRecord } from "./style.ts"

const hyphenated = [
  "accent-height",
  "alignment-baseline",
  "arabic-form",
  "baseline-shift",
  "cap-height",
  "clip-path",
  "clip-rule",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "dominant-baseline",
  "enable-background",
  "fill-opacity",
  "fill-rule",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "glyph-name",
  "glyph-orientation-horizontal",
  "glyph-orientation-vertical",
  "horiz-adv-x",
  "horiz-origin-x",
  "image-rendering",
  "letter-spacing",
  "lighting-color",
  "marker-end",
  "marker-mid",
  "marker-start",
  "overline-position",
  "overline-thickness",
  "paint-order",
  "pointer-events",
  "rendering-intent",
  "shape-rendering",
  "stop-color",
  "stop-opacity",
  "strikethrough-position",
  "strikethrough-thickness",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke-width",
  "text-anchor",
  "text-decoration",
  "text-rendering",
  "transform-origin",
  "underline-position",
  "underline-thickness",
  "unicode-bidi",
  "unicode-range",
  "units-per-em",
  "v-alphabetic",
  "v-hanging",
  "v-ideographic",
  "v-mathematical",
  "vector-effect",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "word-spacing",
  "writing-mode",
  "x-height"
] as const

const camel = (name: string): string => name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())

const renamed: Readonly<Record<string, string>> = {
  className: "class",
  tabIndex: "tabindex",
  crossOrigin: "crossorigin",
  xlinkActuate: "xlink:actuate",
  xlinkArcrole: "xlink:arcrole",
  xlinkHref: "xlink:href",
  xlinkRole: "xlink:role",
  xlinkShow: "xlink:show",
  xlinkTitle: "xlink:title",
  xlinkType: "xlink:type",
  xmlBase: "xml:base",
  xmlLang: "xml:lang",
  xmlSpace: "xml:space",
  xmlnsXlink: "xmlns:xlink",
  ...Object.fromEntries(hyphenated.map((name) => [camel(name), name]))
}

const booleanish: ReadonlySet<string> = new Set([
  "contentEditable",
  "draggable",
  "spellCheck",
  "focusable",
  "autoReverse",
  "externalResourcesRequired",
  "preserveAlpha"
])

const boolean: ReadonlySet<string> = new Set(["hidden", "inert", "itemScope"])

const notAttributes: ReadonlySet<string> = new Set([
  "ref",
  "key",
  "children",
  "dangerouslySetInnerHTML",
  "suppressHydrationWarning",
  "suppressContentEditableWarning",
  "autoFocus",
  "defaultValue",
  "defaultChecked"
])

export type AttributeValue = string | number | boolean | null | undefined

export const attributeName = (name: string): string => renamed[name] ?? name

export const attributeValue = (name: string, value: unknown): string | undefined => {
  if (value === null || value === undefined) return undefined
  if (typeof value === "string") return value
  if (typeof value === "number") return Number.isNaN(value) ? undefined : String(value)
  if (typeof value === "boolean") {
    if (booleanish.has(name) || name.startsWith("aria-") || name.startsWith("data-")) return String(value)
    return boolean.has(name) && value ? "" : undefined
  }
  return undefined
}

export const isAttribute = (name: string): boolean => !notAttributes.has(name)

const styleOf = (value: unknown): string | undefined =>
  typeof value === "object" && value !== null ? styleText(value as StyleRecord) : undefined

export const attributesOf = (record: Readonly<Record<string, unknown>>): Record<string, string> => {
  const out: Record<string, string> = {}
  for (const name in record) {
    if (name === "style" || !isAttribute(name)) continue
    const value = attributeValue(name, record[name])
    if (value !== undefined) out[attributeName(name)] = value
  }
  const style = styleOf(record.style)
  if (style !== undefined) out.style = style
  return out
}

export const svgAttributeNames = Object.keys(renamed)
