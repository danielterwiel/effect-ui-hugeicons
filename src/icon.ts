import type { Html } from "effect/ui/html"
import { type AttributeValue, attributeName, attributesOf, attributeValue } from "./attributes.ts"
import type { StyleRecord } from "./style.ts"

export type IconSvgElement = readonly (readonly [string, { readonly [key: string]: string | number }])[]

export interface SvgAttributes {
  readonly id?: string | undefined
  readonly role?: string | undefined
  readonly tabIndex?: number | undefined
  readonly focusable?: boolean | "true" | "false" | "auto" | undefined
  readonly title?: string | undefined
  readonly lang?: string | undefined
  readonly fill?: string | undefined
  readonly stroke?: string | undefined
  readonly viewBox?: string | undefined
  readonly width?: string | number | undefined
  readonly height?: string | number | undefined
  readonly opacity?: string | number | undefined
  readonly transform?: string | undefined
  readonly preserveAspectRatio?: string | undefined
  readonly strokeLinecap?: "butt" | "round" | "square" | "inherit" | undefined
  readonly strokeLinejoin?: "miter" | "round" | "bevel" | "inherit" | undefined
  readonly strokeOpacity?: string | number | undefined
  readonly strokeDasharray?: string | number | undefined
  readonly strokeDashoffset?: string | number | undefined
  readonly strokeMiterlimit?: string | number | undefined
  readonly fillOpacity?: string | number | undefined
  readonly fillRule?: "nonzero" | "evenodd" | "inherit" | undefined
  readonly clipPath?: string | undefined
  readonly clipRule?: "nonzero" | "evenodd" | "inherit" | undefined
  readonly mask?: string | undefined
  readonly pointerEvents?: string | undefined
  readonly overflow?: string | undefined
  readonly display?: string | undefined
  readonly visibility?: string | undefined
  readonly xmlns?: string | undefined
  readonly [attribute: `aria-${string}`]: AttributeValue
  readonly [attribute: `data-${string}`]: AttributeValue
}

export interface HugeiconsIconProps extends SvgAttributes {
  readonly icon: IconSvgElement
  readonly altIcon?: IconSvgElement | undefined
  readonly showAlt?: boolean | undefined
  readonly size?: string | number | undefined
  readonly strokeWidth?: number | undefined
  readonly absoluteStrokeWidth?: boolean | undefined
  readonly color?: string | undefined
  readonly primaryColor?: string | undefined
  readonly secondaryColor?: string | undefined
  readonly disableSecondaryOpacity?: boolean | undefined
  readonly className?: string | undefined
  readonly style?: StyleRecord | undefined
}

type Loose = Record<string, unknown>

const defaultAttributes: Loose = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none"
}

const childAttributes = (record: Loose): Record<string, string> => {
  const out: Record<string, string> = {}
  for (const name in record) {
    if (name === "key") continue
    const value = attributeValue(name, record[name])
    if (value !== undefined) out[attributeName(name)] = value
  }
  return out
}

const opacityOrder = ([, a]: readonly [string, Loose], [, b]: readonly [string, Loose]): number => {
  const hasOpacityA = a.opacity !== undefined
  const hasOpacityB = b.opacity !== undefined
  return hasOpacityB ? 1 : hasOpacityA ? -1 : 0
}

export const HugeiconsIcon = <Msg>(
  h: Html.H<Msg>,
  {
    color = "currentColor",
    size = 24,
    strokeWidth,
    absoluteStrokeWidth = false,
    className = "",
    altIcon,
    showAlt = false,
    icon,
    primaryColor,
    secondaryColor,
    disableSecondaryOpacity = false,
    ...rest
  }: HugeiconsIconProps
) => {
  const calculatedStrokeWidth = strokeWidth !== undefined
    ? (absoluteStrokeWidth ? (Number(strokeWidth) * 24) / Number(size) : strokeWidth)
    : undefined

  const strokeProps: Loose = calculatedStrokeWidth !== undefined
    ? { strokeWidth: calculatedStrokeWidth, stroke: "currentColor" }
    : {}

  const elementProps: Loose = {
    ...defaultAttributes,
    width: size,
    height: size,
    color: primaryColor || color,
    className,
    ...strokeProps,
    ...rest
  }

  const attributes = attributesOf(elementProps)

  const currentIcon = (showAlt && altIcon) ? altIcon : icon

  const children = ([...currentIcon] as Array<readonly [string, Loose]>)
    .sort(opacityOrder)
    .map(([tag, attrs]) => {
      const isSecondaryPath = attrs.opacity !== undefined
      const pathOpacity = isSecondaryPath && !disableSecondaryOpacity ? attrs.opacity : undefined

      const fillProps: Loose = secondaryColor
        ? (attrs.stroke !== undefined
          ? { stroke: isSecondaryPath ? secondaryColor : (primaryColor || color) }
          : { fill: isSecondaryPath ? secondaryColor : (primaryColor || color) })
        : {}

      return h.el(tag).attrs(childAttributes({
        ...attrs,
        ...strokeProps,
        ...fillProps,
        opacity: pathOpacity
      }))
    })

  return h.svg.attrs(attributes).children(children)
}
