import { Effect, Equal, Schema, Stream } from "effect"
import { Component, Mount, type View } from "effect/ui"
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
  readonly x?: string | number | undefined
  readonly y?: string | number | undefined
  readonly href?: string | undefined
  readonly filter?: string | undefined
  readonly shapeRendering?: string | undefined
  readonly cursor?: string | undefined
  readonly vectorEffect?: string | undefined
  readonly transformOrigin?: string | undefined
  readonly strokeDashoffset?: string | number | undefined
  readonly htmlFor?: string | undefined
  readonly hidden?: boolean | string | undefined
  readonly [attribute: `aria-${string}`]: AttributeValue
  readonly [attribute: `data-${string}`]: AttributeValue
}

export type IconRef = { current: SVGSVGElement | null } | ((node: SVGSVGElement | null) => void)

const eventNames = {
  onClick: "click",
  onDoubleClick: "dblclick",
  onContextMenu: "contextmenu",
  onMouseDown: "mousedown",
  onMouseUp: "mouseup",
  onPointerDown: "pointerdown",
  onPointerMove: "pointermove",
  onPointerUp: "pointerup",
  onPointerCancel: "pointercancel",
  onPointerEnter: "pointerenter",
  onPointerLeave: "pointerleave",
  onKeyDown: "keydown",
  onKeyUp: "keyup",
  onFocus: "focus",
  onBlur: "blur"
} as const

type EventProps<Msg> = {
  readonly [K in keyof typeof eventNames]?: View.Handler<Msg, Html.SvgEvents[(typeof eventNames)[K]]> | undefined
}

export interface HugeiconsIconProps<Msg = unknown> extends SvgAttributes, EventProps<Msg> {
  readonly ref?: IconRef | undefined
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

export interface HugeiconsProps<Msg = unknown> extends Omit<HugeiconsIconProps<Msg>, "icon"> {
  readonly icon?: IconSvgElement | undefined
}

type Loose = Record<string, unknown>

const assign = (ref: IconRef, node: SVGSVGElement | null): void => {
  if (typeof ref === "function") ref(node)
  else ref.current = node
}

const RefMount = Mount.make("HugeiconsIconRef", { args: { ref: Schema.Any } }, (node: SVGSVGElement, args, changes) =>
  Effect.gen(function*() {
    let current = args.ref as IconRef
    assign(current, node)
    yield* Effect.addFinalizer(() => Effect.sync(() => assign(current, null)))
    yield* Stream.runForEach(changes, (next) =>
      Effect.sync(() => {
        const ref = next.ref as IconRef
        if (ref === current) return
        assign(current, null)
        current = ref
        assign(current, node)
      }))
    return Component.noop
  }))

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
    ref,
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
  }: HugeiconsIconProps<Msg>
): Html.SvgElement<Msg, never, SVGSVGElement, "svg"> => {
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

  let svg: ReturnType<typeof h.svg.attrs> = h.svg.attrs(attributes)
  for (const name of Object.keys(eventNames) as Array<keyof typeof eventNames>) {
    const handler = rest[name]
    if (handler !== undefined) svg = svg.on(eventNames[name], handler as never)
  }
  if (ref !== undefined) {
    if (typeof ref === "object") Equal.byReferenceUnsafe(ref)
    svg = svg.onMount(RefMount({ ref })) as never
  }
  return svg.children(children)
}
