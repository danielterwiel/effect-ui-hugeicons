import { differs, oracleProperty, pass } from "@tanstack/oracles"
import fc from "fast-check"
import { afterEach } from "vitest"
import { dispose, renderSvg } from "./render.ts"
import { observeOrThrown } from "./support.ts"

afterEach(dispose)

const attributesOf = (element: Element): Record<string, string> =>
  Object.fromEntries(Array.from(element.attributes).map((attribute) => [attribute.name, attribute.value]))

interface StrokeHistory {
  readonly size: number
  readonly quarters: number
  readonly absolute: boolean
}

oracleProperty<StrokeHistory, string>({
  id: "hugeicons.stroke-width",
  law: {
    statement:
      "For a strokeWidth, the svg and every icon element carry stroke-width equal to it, or to strokeWidth * 24 / size when absoluteStrokeWidth is set, and stroke currentColor.",
    authority: "@hugeicons/react 1.1.9, HugeiconsIcon.tsx, calculatedStrokeWidth and strokeProps.",
    limits: "Whole-number sizes from 8 to 64 and strokeWidth in steps of a quarter."
  },
  owns: ["src/icon.ts"],
  histories: {
    arbitrary: fc.record({
      size: fc.integer({ min: 8, max: 64 }),
      quarters: fc.integer({ min: 1, max: 16 }),
      absolute: fc.boolean()
    }),
    runs: 40,
    fixedSeeds: [1, 2],
    fixed: [{ name: "absolute 16", history: { size: 16, quarters: 6, absolute: true } }]
  },
  model: (plan) => String(plan.absolute ? ((plan.quarters / 4) * 24) / plan.size : plan.quarters / 4),
  driver: (plan, observe) => {
    observeOrThrown(observe, "stroke widths", () => {
      const svg = renderSvg([["path", { d: "M0 0", stroke: "red", strokeWidth: "9" }]], {
        size: plan.size,
        strokeWidth: plan.quarters / 4,
        ...(plan.absolute ? { absoluteStrokeWidth: true } : {})
      })
      return [svg.getAttribute("stroke-width"), svg.firstElementChild?.getAttribute("stroke-width"), svg.getAttribute("stroke"), svg.firstElementChild?.getAttribute("stroke")]
    })
  },
  check: (_plan, observations, expected) =>
    differs("stroke widths", "stroke width", observations[0]?.value, [expected, expected, "currentColor", "currentColor"]) ?? pass,
  calibrations: [
    {
      name: "unscaled",
      law: "stroke width",
      history: { fixed: "absolute 16" },
      corrupt: (trace) => trace.map((each) => ({ ...each, value: ["1.5", "1.5", "currentColor", "currentColor"] }))
    }
  ]
})

interface OrderHistory {
  readonly opacities: ReadonlyArray<boolean>
}

oracleProperty<OrderHistory, ReadonlyArray<number>>({
  id: "hugeicons.element-order",
  law: {
    statement: "Icon elements that carry an opacity come before the ones that do not, and each group keeps the order of the icon data.",
    authority: "@hugeicons/react 1.1.9, the sort in HugeiconsIcon.tsx, observed in React 19.2.8 on the characterization tests.",
    limits: "Icons of up to six elements."
  },
  owns: ["src/icon.ts"],
  histories: {
    arbitrary: fc.record({ opacities: fc.array(fc.boolean(), { minLength: 0, maxLength: 6 }) }),
    runs: 60,
    fixedSeeds: [1, 2],
    fixed: [{ name: "mixed", history: { opacities: [false, true, false, true] } }]
  },
  model: (plan) => {
    const indices = plan.opacities.map((_, index) => index)
    return [...indices.filter((index) => plan.opacities[index]), ...indices.filter((index) => !plan.opacities[index])]
  },
  driver: (plan, observe) => {
    observeOrThrown(observe, "order", () => {
      const icon = plan.opacities.map((has, index) => ["path", has ? { d: `M${index}`, opacity: "0.4" } : { d: `M${index}` }] as const)
      const svg = renderSvg(icon, {})
      return Array.from(svg.children).map((child) => Number((child.getAttribute("d") ?? "").slice(1)))
    })
  },
  check: (_plan, observations, expected) => differs("order", "opacity first", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "reversed",
      law: "opacity first",
      history: { fixed: "mixed" },
      corrupt: (trace) => trace.map((each) => ({ ...each, value: [...(each.value as Array<number>)].reverse() }))
    }
  ]
})

const names: ReadonlyArray<readonly [string, string]> = [
  ["strokeLinecap", "stroke-linecap"],
  ["fillRule", "fill-rule"],
  ["clipPath", "clip-path"],
  ["pointerEvents", "pointer-events"],
  ["tabIndex", "tabindex"],
  ["viewBox", "viewBox"],
  ["role", "role"],
  ["aria-label", "aria-label"],
  ["data-slot", "data-slot"],
  ["xlinkHref", "xlink:href"],
  ["htmlFor", "for"],
  ["crossOrigin", "crossorigin"],
  ["xlinkActuate", "xlink:actuate"],
  ["xlinkArcrole", "xlink:arcrole"],
  ["xlinkRole", "xlink:role"],
  ["xlinkShow", "xlink:show"],
  ["xlinkTitle", "xlink:title"],
  ["xlinkType", "xlink:type"],
  ["xmlBase", "xml:base"],
  ["xmlLang", "xml:lang"],
  ["xmlSpace", "xml:space"],
  ["xmlnsXlink", "xmlns:xlink"]
]

interface NameHistory {
  readonly picks: ReadonlyArray<number>
  readonly value: string
}

oracleProperty<NameHistory, Record<string, string>>({
  id: "hugeicons.attribute-names",
  law: {
    statement: "A prop given to the icon is written on the svg under the attribute name React 19 gives it, with the value as text.",
    authority: "React 19.2.8 rendering @hugeicons/react 1.1.9, recorded in the characterization tests and in ORACLE.md.",
    limits: "Twenty-two names, string values."
  },
  owns: ["src/attributes.ts"],
  histories: {
    arbitrary: fc.record({
      picks: fc.uniqueArray(fc.integer({ min: 0, max: names.length - 1 }), { minLength: 1, maxLength: 5 }),
      value: fc.constantFrom("a", "none", "1")
    }),
    runs: 40,
    fixedSeeds: [1, 2],
    fixed: [{ name: "camel", history: { picks: [0, 1], value: "none" } }]
  },
  model: (plan) => Object.fromEntries(plan.picks.map((pick) => [names[pick]?.[1] ?? "", plan.value])),
  driver: (plan, observe) => {
    observeOrThrown(observe, "attributes", () => {
      const rest = Object.fromEntries(plan.picks.map((pick) => [names[pick]?.[0] ?? "", plan.value]))
      const svg = renderSvg([], rest)
      const all = attributesOf(svg)
      return Object.fromEntries(plan.picks.map((pick) => [names[pick]?.[1] ?? "", all[names[pick]?.[1] ?? ""]]))
    })
  },
  check: (_plan, observations, expected) => differs("attributes", "attribute names", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "camel case kept",
      law: "attribute names",
      history: { fixed: "camel" },
      corrupt: (trace) => trace.map((each) => ({ ...each, value: { strokeLinecap: "none", fillRule: "none" } }))
    }
  ]
})

const properties: ReadonlyArray<readonly [string, string, boolean]> = [
  ["marginTop", "margin-top", false],
  ["opacity", "opacity", true],
  ["zIndex", "z-index", true],
  ["lineHeight", "line-height", true],
  ["paddingLeft", "padding-left", false],
  ["fontSize", "font-size", false]
]

interface StyleHistory {
  readonly picks: ReadonlyArray<number>
  readonly number: number
}

oracleProperty<StyleHistory, Record<string, string>>({
  id: "hugeicons.style-units",
  law: {
    statement: "A number in the style object is written with px, except the unitless properties (zero reads back as 0px, as the style declaration serializes it), where it is written as the bare number; a string is written as it is.",
    authority: "React 19.2.8 rendering @hugeicons/react 1.1.9: its style handling, seen in the characterization tests.",
    limits: "Six properties and whole numbers from 1 to 9."
  },
  owns: ["src/style.ts"],
  histories: {
    arbitrary: fc.record({
      picks: fc.uniqueArray(fc.integer({ min: 0, max: properties.length - 1 }), { minLength: 1, maxLength: 4 }),
      number: fc.integer({ min: 0, max: 9 })
    }),
    runs: 40,
    fixedSeeds: [1, 2],
    fixed: [{ name: "mixed", history: { picks: [0, 1, 2], number: 3 } }]
  },
  model: (plan) =>
    Object.fromEntries(
      plan.picks.map((pick) => {
        const [, dashed, unitless] = properties[pick] ?? ["", "", false]
        return [dashed, unitless ? String(plan.number) : `${plan.number}px`]
      })
    ),
  driver: (plan, observe) => {
    observeOrThrown(observe, "style", () => {
      const style = Object.fromEntries(plan.picks.map((pick) => [properties[pick]?.[0] ?? "", plan.number]))
      const svg = renderSvg([], { style }) as SVGElement
      return Object.fromEntries(plan.picks.map((pick) => [properties[pick]?.[1] ?? "", svg.style.getPropertyValue(properties[pick]?.[1] ?? "")]))
    })
  },
  check: (_plan, observations, expected) => differs("style", "style units", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "px on opacity",
      law: "style units",
      history: { fixed: "mixed" },
      corrupt: (trace) => trace.map((each) => ({ ...each, value: { "margin-top": "3px", opacity: "3px", "z-index": "3px" } }))
    }
  ]
})

interface DefaultsHistory {
  readonly size: number
  readonly sizeKind: "default" | "number" | "text"
  readonly color: "default" | "set"
  readonly primary: "none" | "set"
  readonly className: "default" | "set"
  readonly ignored: boolean
}

oracleProperty<DefaultsHistory, ReadonlyArray<readonly [string, string]>>({
  id: "hugeicons.defaults",
  law: {
    statement:
      "With no other props the svg has xmlns, a 24 by 24 viewBox, fill none, size 24, color currentColor and an empty class; size sets width and height, primaryColor wins over color, and className sets the class.",
    authority: "@hugeicons/react 1.1.9, HugeiconsIcon.tsx, defaultAttributes and the destructured defaults.",
    limits: "Sizes 1 to 99 as number or as text with em; fixed colors and class."
  },
  owns: ["src/icon.ts"],
  histories: {
    arbitrary: fc.record({
      size: fc.integer({ min: 1, max: 99 }),
      sizeKind: fc.constantFrom("default", "number", "text"),
      color: fc.constantFrom("default", "set"),
      primary: fc.constantFrom("none", "set"),
      className: fc.constantFrom("default", "set"),
      ignored: fc.boolean()
    }),
    runs: 50,
    fixedSeeds: [1, 2],
    fixed: [{ name: "all set", history: { size: 7, sizeKind: "text", color: "set", primary: "set", className: "set", ignored: true } }]
  },
  model: (plan) => {
    const size = plan.sizeKind === "default" ? "24" : plan.sizeKind === "number" ? String(plan.size) : `${plan.size}em`
    return [
      ["xmlns", "http://www.w3.org/2000/svg"],
      ["width", size],
      ["height", size],
      ["viewBox", "0 0 24 24"],
      ["fill", "none"],
      ["color", plan.primary === "set" ? "navy" : plan.color === "set" ? "tomato" : "currentColor"],
      ["class", plan.className === "set" ? "a b" : ""]
    ]
  },
  driver: (plan, observe) => {
    observeOrThrown(observe, "attributes", () => {
      const props: Record<string, unknown> = {}
      if (plan.sizeKind === "number") props.size = plan.size
      if (plan.sizeKind === "text") props.size = `${plan.size}em`
      if (plan.color === "set") props.color = "tomato"
      if (plan.primary === "set") props.primaryColor = "navy"
      if (plan.className === "set") props.className = "a b"
      if (plan.ignored) {
        Object.assign(props, { children: "x", ref: () => undefined, autoFocus: true, defaultValue: "d", suppressHydrationWarning: true, style: null, onClick: () => undefined })
      }
      return Object.entries(attributesOf(renderSvg([], props)))
    })
  },
  check: (_plan, observations, expected) => differs("attributes", "defaults", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "color ignores primary",
      law: "defaults",
      history: { fixed: "all set" },
      corrupt: (trace) =>
        trace.map((each) => ({ ...each, value: (each.value as Array<readonly [string, string]>).map(([name, value]) => (name === "color" ? [name, "tomato"] : [name, value])) }))
    }
  ]
})

interface ToneHistory {
  readonly secondary: "none" | "set"
  readonly primary: "none" | "set"
  readonly color: "none" | "set"
  readonly disable: boolean
  readonly elements: ReadonlyArray<{ readonly filled: boolean; readonly opacity: boolean }>
}

type ToneRow = readonly [string | null, string | null, string | null, boolean]

oracleProperty<ToneHistory, ReadonlyArray<ToneRow>>({
  id: "hugeicons.two-tone",
  law: {
    statement:
      "Without secondaryColor each element keeps currentColor; with it, an element that has an opacity takes secondaryColor and the others primaryColor, else color, else currentColor, on stroke for a stroked element and on fill for a filled one; the opacity is kept unless disableSecondaryOpacity is set.",
    authority: "@hugeicons/react 1.1.9, HugeiconsIcon.tsx, fillProps and pathOpacity.",
    limits: "Up to four elements, each stroked or filled, with or without opacity 0.4."
  },
  owns: ["src/icon.ts", "src/attributes.ts"],
  histories: {
    arbitrary: fc.record({
      secondary: fc.constantFrom("none", "set"),
      primary: fc.constantFrom("none", "set"),
      color: fc.constantFrom("none", "set"),
      disable: fc.boolean(),
      elements: fc.array(fc.record({ filled: fc.boolean(), opacity: fc.boolean() }), { minLength: 1, maxLength: 4 })
    }),
    runs: 80,
    fixedSeeds: [1, 2],
    fixed: [
      {
        name: "mixed",
        history: {
          secondary: "set",
          primary: "set",
          color: "set",
          disable: false,
          elements: [
            { filled: false, opacity: true },
            { filled: true, opacity: false },
            { filled: true, opacity: true }
          ]
        }
      }
    ]
  },
  model: (plan) => {
    const rows = plan.elements.map((element) => {
      const base = plan.primary === "set" ? "navy" : plan.color === "set" ? "tomato" : "currentColor"
      const paint = plan.secondary === "set" ? (element.opacity ? "gold" : base) : "currentColor"
      const opacity = element.opacity && !plan.disable ? "0.4" : null
      return (element.filled ? [null, paint, opacity, false] : [paint, null, opacity, false]) as ToneRow
    })
    return [...rows.filter((_, index) => plan.elements[index]?.opacity), ...rows.filter((_, index) => !plan.elements[index]?.opacity)]
  },
  driver: (plan, observe) => {
    observeOrThrown(observe, "elements", () => {
      const icon = plan.elements.map(
        (element, index) =>
          [
            "path",
            {
              d: `M${index}`,
              key: String(index),
              ...(element.filled ? { fill: "currentColor" } : { stroke: "currentColor" }),
              ...(element.opacity ? { opacity: "0.4" } : {})
            }
          ] as const
      )
      const props: Record<string, unknown> = plan.disable ? { disableSecondaryOpacity: true } : {}
      if (plan.secondary === "set") props.secondaryColor = "gold"
      if (plan.primary === "set") props.primaryColor = "navy"
      if (plan.color === "set") props.color = "tomato"
      const svg = renderSvg(icon, props)
      return Array.from(svg.children).map((child) => [child.getAttribute("stroke"), child.getAttribute("fill"), child.getAttribute("opacity"), child.hasAttribute("key")])
    })
  },
  check: (_plan, observations, expected) => differs("elements", "two-tone", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "primary everywhere",
      law: "two-tone",
      history: { fixed: "mixed" },
      corrupt: (trace) =>
        trace.map((each) => ({ ...each, value: (each.value as Array<ToneRow>).map(([s, f, o, k]) => [s === null ? null : "navy", f === null ? null : "navy", o, k]) }))
    }
  ]
})

const kinds = ["string", "number", "true", "false", "null", "undefined", "nan"] as const

const valueOf = (kind: (typeof kinds)[number]): unknown =>
  kind === "string" ? "s" : kind === "number" ? 3 : kind === "true" ? true : kind === "false" ? false : kind === "null" ? null : kind === "nan" ? Number.NaN : undefined

const valueNames: ReadonlyArray<readonly [string, "text" | "tag" | "plain"]> = [
  ["aria-hidden", "text"],
  ["data-x", "text"],
  ["focusable", "text"],
  ["draggable", "text"],
  ["hidden", "tag"],
  ["role", "plain"],
  ["id", "plain"]
]

interface ValueHistory {
  readonly name: number
  readonly kind: (typeof kinds)[number]
}

oracleProperty<ValueHistory, string | null>({
  id: "hugeicons.attribute-values",
  law: {
    statement:
      "A string is written as it is and a number as its text; NaN is written as NaN; null and undefined write nothing; a boolean is written as true or false text for aria-*, data-*, focusable and draggable, as an empty attribute for hidden when it is true, a non-empty string or a number, and nothing otherwise, and nothing for any other name.",
    authority: "React 19.2.8 rendering @hugeicons/react 1.1.9; the oracle compares the same props with the original.",
    limits: "Seven names and the seven value kinds."
  },
  owns: ["src/attributes.ts"],
  histories: {
    arbitrary: fc.record({ name: fc.integer({ min: 0, max: valueNames.length - 1 }), kind: fc.constantFrom(...kinds) }),
    runs: 60,
    fixedSeeds: [1, 2],
    fixed: [{ name: "boolean aria", history: { name: 0, kind: "true" } }]
  },
  model: (plan) => {
    const [, how] = valueNames[plan.name] ?? ["", "plain"]
    if (how === "tag") return plan.kind === "string" || plan.kind === "number" || plan.kind === "true" ? "" : null
    if (plan.kind === "string") return "s"
    if (plan.kind === "number") return "3"
    if (plan.kind === "nan") return "NaN"
    if (plan.kind === "null" || plan.kind === "undefined") return null
    if (how === "text") return plan.kind
    return null
  },
  driver: (plan, observe) => {
    observeOrThrown(observe, "value", () => {
      const name = valueNames[plan.name]?.[0] ?? ""
      return renderSvg([], { [name]: valueOf(plan.kind) }).getAttribute(name)
    })
  },
  check: (_plan, observations, expected) => differs("value", "attribute values", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "booleans dropped",
      law: "attribute values",
      history: { fixed: "boolean aria" },
      corrupt: (trace) => trace.map((each) => ({ ...each, value: null }))
    }
  ]
})

type StyleKind = "text" | "padded" | "empty" | "null" | "zero" | "five" | "yes" | "important"

const styleKinds: ReadonlyArray<StyleKind> = ["text", "padded", "empty", "null", "zero", "five", "yes", "important"]

const texts = { marginTop: "1em", opacity: "0.5", "--x": "1em", "--myVar": "1em", flexGrow: "1.5", cssFloat: "left" } as const

const styleValueOf = (kind: StyleKind, property: keyof typeof texts): unknown =>
  kind === "text"
    ? texts[property]
    : kind === "padded"
      ? ` ${texts[property]} `
      : kind === "empty"
        ? ""
        : kind === "null"
          ? null
          : kind === "zero"
            ? 0
            : kind === "five"
              ? 5
              : kind === "important"
                ? `${texts[property]} !important`
                : true

interface StyleValueHistory {
  readonly property: "marginTop" | "opacity" | "--x" | "--myVar" | "flexGrow" | "cssFloat"
  readonly kind: StyleKind
}

const styleProperties = { marginTop: "margin-top", opacity: "opacity", "--x": "--x", "--myVar": "--myVar", flexGrow: "flex-grow", cssFloat: "float" } as const

oracleProperty<StyleValueHistory, string>({
  id: "hugeicons.style-values",
  law: {
    statement:
      "A style string is written trimmed; empty, null and boolean values write nothing; a number is written with px unless the property is unitless or a custom property, where it is written bare.",
    authority: "React 19.2.8 style handling, seen through @hugeicons/react 1.1.9.",
    limits: "Six properties and eight value kinds; reads back through the style declaration."
  },
  owns: ["src/style.ts"],
  histories: {
    arbitrary: fc.record({
      property: fc.constantFrom("marginTop", "opacity", "--x", "--myVar", "flexGrow", "cssFloat"),
      kind: fc.constantFrom(...styleKinds)
    }).filter((plan) => !(plan.kind === "important" && plan.property.startsWith("--"))),
    runs: 80,
    fixedSeeds: [1, 2],
    fixed: [{ name: "custom five", history: { property: "--x", kind: "five" } }]
  },
  model: (plan) => {
    const bare = plan.property === "opacity" || plan.property === "--x" || plan.property === "--myVar" || plan.property === "flexGrow"
    if (plan.kind === "text" || plan.kind === "padded") return texts[plan.property]
    if (plan.kind === "zero" && plan.property === "cssFloat") return ""
    if (plan.kind === "five" && plan.property === "cssFloat") return ""
    if (plan.kind === "zero") return bare ? "0" : "0px"
    if (plan.kind === "five") return bare ? "5" : "5px"
    return ""
  },
  driver: (plan, observe) => {
    observeOrThrown(observe, "value", () => {
      const svg = renderSvg([], { style: { [plan.property]: styleValueOf(plan.kind, plan.property) } }) as SVGElement
      return svg.style.getPropertyValue(styleProperties[plan.property])
    })
  },
  check: (_plan, observations, expected) => differs("value", "style values", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "custom gets px",
      law: "style values",
      history: { fixed: "custom five" },
      corrupt: (trace) => trace.map((each) => ({ ...each, value: "5px" }))
    }
  ]
})

interface AltHistory {
  readonly show: "omitted" | "false" | "true"
  readonly hasAlt: boolean
}

oracleProperty<AltHistory, string>({
  id: "hugeicons.alt-icon",
  law: {
    statement: "The altIcon is drawn when showAlt is true and an altIcon is given; in every other case the icon is drawn.",
    authority: "@hugeicons/react 1.1.9, HugeiconsIcon.tsx, currentIcon.",
    limits: "Two one-element icons."
  },
  owns: ["src/icon.ts"],
  histories: {
    arbitrary: fc.record({ show: fc.constantFrom("omitted", "false", "true"), hasAlt: fc.boolean() }),
    runs: 20,
    fixedSeeds: [1, 2],
    fixed: [{ name: "alt shown", history: { show: "true", hasAlt: true } }]
  },
  model: (plan) => (plan.show === "true" && plan.hasAlt ? "alt" : "main"),
  driver: (plan, observe) => {
    observeOrThrown(observe, "drawn", () => {
      const props: Record<string, unknown> = {}
      if (plan.show !== "omitted") props.showAlt = plan.show === "true"
      if (plan.hasAlt) props.altIcon = [["path", { d: "alt" }]]
      return renderSvg([["path", { d: "main" }]], props).firstElementChild?.getAttribute("d")
    })
  },
  check: (_plan, observations, expected) => differs("drawn", "alt icon", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "always main",
      law: "alt icon",
      history: { fixed: "alt shown" },
      corrupt: (trace) => trace.map((each) => ({ ...each, value: "main" }))
    }
  ]
})

const handlerEvents: ReadonlyArray<readonly [string, string, () => Event]> = [
  ["onClick", "click", () => new MouseEvent("click", { bubbles: true })],
  ["onDoubleClick", "dblclick", () => new MouseEvent("dblclick", { bubbles: true })],
  ["onKeyDown", "keydown", () => new KeyboardEvent("keydown", { key: "a", bubbles: true })],
  ["onKeyUp", "keyup", () => new KeyboardEvent("keyup", { key: "a", bubbles: true })],
  ["onPointerDown", "pointerdown", () => new MouseEvent("pointerdown", { bubbles: true })],
  ["onPointerUp", "pointerup", () => new MouseEvent("pointerup", { bubbles: true })],
  ["onContextMenu", "contextmenu", () => new MouseEvent("contextmenu", { bubbles: true })],
  ["onMouseDown", "mousedown", () => new MouseEvent("mousedown", { bubbles: true })],
  ["onMouseUp", "mouseup", () => new MouseEvent("mouseup", { bubbles: true })],
  ["onPointerCancel", "pointercancel", () => new MouseEvent("pointercancel", { bubbles: true })],
  ["onPointerEnter", "pointerenter", () => new MouseEvent("pointerenter")],
  ["onPointerLeave", "pointerleave", () => new MouseEvent("pointerleave")],
  ["onFocus", "focus", () => new FocusEvent("focus")],
  ["onBlur", "blur", () => new FocusEvent("blur")]
]

interface WiringHistory {
  readonly ref: "none" | "object" | "function"
  readonly handlers: ReadonlyArray<number>
  readonly fire: ReadonlyArray<number>
}

interface Wiring {
  readonly calls: ReadonlyArray<string>
  readonly refSet: boolean
  readonly refAfterUnmount: boolean | null
}

oracleProperty<WiringHistory, Wiring>({
  id: "hugeicons.ref-and-events",
  law: {
    statement:
      "A handler prop is called once for each event of its kind sent to the svg or to an element inside it, in the order sent, and never for another kind; a ref receives the svg at mount and null at unmount.",
    authority: "React 19.2.8 rendering @hugeicons/react 1.1.9 (ref and the handler props of ...rest).",
    limits: "Fourteen handler props (not pointermove, which the host delivers a frame later), events sent from script; handlers get a plain payload, not React's event."
  },
  owns: ["src/icon.ts"],
  histories: {
    arbitrary: fc.record({
      ref: fc.constantFrom("none", "object", "function"),
      handlers: fc.uniqueArray(fc.integer({ min: 0, max: handlerEvents.length - 1 }), { maxLength: 4 }),
      fire: fc.array(fc.integer({ min: 0, max: handlerEvents.length - 1 }), { maxLength: 5 })
    }),
    runs: 40,
    fixedSeeds: [1, 2],
    fixed: [{ name: "click and ref", history: { ref: "object", handlers: [0], fire: [0, 2, 0] } }]
  },
  model: (plan) => ({
    calls: plan.fire.filter((index) => plan.handlers.includes(index)).map((index) => handlerEvents[index]?.[0] ?? ""),
    refSet: plan.ref !== "none",
    refAfterUnmount: plan.ref === "none" ? null : false
  }),
  driver: (plan, observe) => {
    observeOrThrown(observe, "wiring", () => {
      const calls: Array<string> = []
      const object: { current: Element | null } = { current: null }
      const props: Record<string, unknown> = {}
      for (const index of plan.handlers) props[handlerEvents[index]?.[0] ?? ""] = () => void calls.push(handlerEvents[index]?.[0] ?? "")
      if (plan.ref === "object") props.ref = object
      let functionRef: Element | null = null
      if (plan.ref === "function") props.ref = (node: Element | null) => void (functionRef = node)
      const svg = renderSvg([["path", { d: "M0" }]], props)
      const refSet = plan.ref === "object" ? object.current === svg : plan.ref === "function" ? functionRef === svg : false
      for (const index of plan.fire) {
        const own = ["pointerenter", "pointerleave", "focus", "blur"].includes(handlerEvents[index]?.[1] ?? "")
        const target = own || index % 2 === 0 ? svg : (svg.firstElementChild ?? svg)
        target.dispatchEvent(handlerEvents[index]?.[2]() as Event)
      }
      dispose()
      const refAfterUnmount = plan.ref === "object" ? object.current !== null : plan.ref === "function" ? functionRef !== null : null
      return { calls, refSet, refAfterUnmount }
    })
  },
  check: (_plan, observations, expected) => differs("wiring", "ref and events", observations[0]?.value, expected) ?? pass,
  calibrations: [
    {
      name: "no calls",
      law: "ref and events",
      history: { fixed: "click and ref" },
      corrupt: (trace) => trace.map((each) => ({ ...each, value: { ...(each.value as object), calls: [] } }))
    }
  ]
})
