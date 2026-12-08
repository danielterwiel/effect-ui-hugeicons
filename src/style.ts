const unitless: ReadonlySet<string> = new Set([
  "animationIterationCount",
  "aspectRatio",
  "borderImageOutset",
  "borderImageSlice",
  "borderImageWidth",
  "boxFlex",
  "boxFlexGroup",
  "boxOrdinalGroup",
  "columnCount",
  "columns",
  "flex",
  "flexGrow",
  "flexPositive",
  "flexShrink",
  "flexNegative",
  "flexOrder",
  "gridArea",
  "gridRow",
  "gridRowEnd",
  "gridRowSpan",
  "gridRowStart",
  "gridColumn",
  "gridColumnEnd",
  "gridColumnSpan",
  "gridColumnStart",
  "fontWeight",
  "lineClamp",
  "lineHeight",
  "opacity",
  "order",
  "orphans",
  "scale",
  "tabSize",
  "widows",
  "zIndex",
  "zoom",
  "fillOpacity",
  "floodOpacity",
  "stopOpacity",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth"
])

export type StyleValue = string | number | null | undefined | boolean

export type StyleRecord = Readonly<Record<string, StyleValue>>

const prefixed = /^(Webkit|Moz|ms|O)(?=[A-Z])/

const isUnitless = (name: string): boolean => unitless.has(name.replace(prefixed, "").replace(/^[A-Z]/, (c) => c.toLowerCase()))

export const styleValue = (name: string, value: StyleValue): string | undefined => {
  if (value === null || value === undefined || typeof value === "boolean" || value === "") return undefined
  if (typeof value === "string") return !name.startsWith("--") && value.includes("!important") ? undefined : value.trim()
  if (name.startsWith("--") || value === 0 || isUnitless(name)) return String(value)
  return `${value}px`
}

const hyphenate = (name: string): string => {
  if (name.startsWith("--")) return name
  if (name === "cssFloat") return "float"
  const text = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
  return text.startsWith("ms-") ? `-${text}` : text
}

let scratch: CSSStyleDeclaration | undefined

const canonical = (text: string): string => {
  if (typeof document === "undefined") return text
  scratch ??= document.createElement("div").style
  scratch.cssText = text
  return scratch.cssText
}

export const styleText = (style: StyleRecord): string | undefined => {
  const parts: Array<string> = []
  for (const name in style) {
    const value = styleValue(name, style[name])
    if (value !== undefined) parts.push(`${hyphenate(name)}:${value}`)
  }
  return parts.length === 0 ? undefined : canonical(parts.join(";"))
}
