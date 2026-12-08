import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import {
  AccessIcon,
  AirpodIcon,
  Alert01Icon,
  AngelIcon,
  ArchiveXIcon,
  ArrowBigRightDashIcon,
  BaseballBatIcon,
  Home01Icon
} from "@hugeicons/core-free-icons"
import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render } from "./arrange.ts"

afterEach(cleanup)

interface Shape {
  readonly tag: string
  readonly namespace: string | null
  readonly attributes: Record<string, string>
  readonly children: ReadonlyArray<Shape>
}

const shapeOf = (element: Element): Shape => ({
  tag: element.localName,
  namespace: element.namespaceURI,
  attributes: Object.fromEntries(
    Array.from(element.attributes)
      .map((attribute) => [attribute.name, attribute.value] as const)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  ),
  children: Array.from(element.children).map(shapeOf)
})

const svgOf = (container: HTMLElement): Element => {
  const svg = container.querySelector("svg")
  if (svg === null) throw new Error("no svg was rendered")
  return svg
}

const twoPaths: IconSvgElement = [
  ["path", { d: "M0 0L1 1", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { opacity: "0.4", d: "M2 2L3 3", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
]

const filled: IconSvgElement = [
  ["path", { d: "M0 0L1 1", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd", key: "0" }],
  ["path", { opacity: "0.4", d: "M2 2L3 3", fill: "currentColor", key: "1" }]
]

const secondFirst: IconSvgElement = [
  ["path", { opacity: "0.4", d: "M0 0", stroke: "currentColor", key: "0" }],
  ["path", { d: "M1 1", stroke: "currentColor", key: "1" }],
  ["circle", { opacity: "0.2", cx: "5", cy: "5", r: "2", stroke: "currentColor", key: "2" }],
  ["rect", { x: "1", y: "2", width: "3", height: "4", rx: "1", key: "3" }]
]

describe("HugeiconsIcon defaults", () => {
  it("renders one svg in the SVG namespace with the default attributes", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} />)
    expect(container.children.length).toBe(1)
    expect(shapeOf(svgOf(container)).namespace).toBe("http://www.w3.org/2000/svg")
    expect(shapeOf(svgOf(container)).attributes).toEqual({
      class: "",
      color: "currentColor",
      fill: "none",
      height: "24",
      viewBox: "0 0 24 24",
      width: "24",
      xmlns: "http://www.w3.org/2000/svg"
    })
  })

  it("renders each icon element as a child in the SVG namespace with camelCase names turned into SVG names", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} />)
    const [secondary, primary] = shapeOf(svgOf(container)).children
    expect(primary).toEqual({
      tag: "path",
      namespace: "http://www.w3.org/2000/svg",
      attributes: { d: "M0 0L1 1", stroke: "currentColor", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.5" },
      children: []
    })
    expect(secondary?.attributes).toEqual({
      d: "M2 2L3 3",
      opacity: "0.4",
      stroke: "currentColor",
      "stroke-linecap": "round",
      "stroke-width": "1.5"
    })
  })

  it("never writes the key of an icon element as an attribute", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} />)
    expect(container.querySelectorAll("[key]").length).toBe(0)
  })

  it("puts the elements with an opacity before the others, in the order the sort gives", () => {
    const { container } = render(<HugeiconsIcon icon={secondFirst} />)
    expect(shapeOf(svgOf(container)).children.map((child) => child.attributes.d ?? child.attributes.cx ?? child.attributes.x)).toEqual([
      "M0 0",
      "5",
      "M1 1",
      "1"
    ])
  })

  it("does not change the icon array it is given", () => {
    const before = JSON.stringify(secondFirst)
    render(<HugeiconsIcon icon={secondFirst} />)
    expect(JSON.stringify(secondFirst)).toBe(before)
  })

  it("renders rect, circle and ellipse elements as they are", () => {
    const { container } = render(<HugeiconsIcon icon={[...secondFirst, ["ellipse", { cx: "1", cy: "2", rx: "3", ry: "4" }]]} />)
    expect(Array.from(svgOf(container).children).map((child) => child.localName)).toEqual(["path", "circle", "path", "rect", "ellipse"])
  })

  it("renders nothing inside the svg for an empty icon", () => {
    const { container } = render(<HugeiconsIcon icon={[]} />)
    expect(svgOf(container).children.length).toBe(0)
  })
})

describe("HugeiconsIcon size, class and style", () => {
  it("sets width and height from a number", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} size={16} />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({ width: "16", height: "16" })
  })

  it("sets width and height from a string", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} size="1.5em" />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({ width: "1.5em", height: "1.5em" })
  })

  it("uses 24 when size is undefined", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} {...({ size: undefined } as object)} />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({ width: "24", height: "24" })
  })

  it("sets the class from className", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} className="icon x1a2b" />)
    expect(svgOf(container).getAttribute("class")).toBe("icon x1a2b")
  })

  it("renders an inline style with units, unitless numbers and custom properties", () => {
    const { container } = render(
      <HugeiconsIcon
        icon={twoPaths}
        style={{ marginTop: 4, opacity: 0.5, zIndex: 3, lineHeight: 1.5, width: "2rem", "--accent": "red", color: "blue", top: 0 } as never}
      />
    )
    const style = (svgOf(container) as SVGElement).style
    expect(style.marginTop).toBe("4px")
    expect(style.opacity).toBe("0.5")
    expect(style.zIndex).toBe("3")
    expect(style.lineHeight).toBe("1.5")
    expect(style.width).toBe("2rem")
    expect(style.getPropertyValue("--accent")).toBe("red")
    expect(style.color).toBe("blue")
    expect(style.top).toBe("0px")
  })

  it("leaves out style values that are null, undefined or empty", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} style={{ color: "red", margin: null, padding: undefined, border: "" } as never} />)
    expect((svgOf(container) as SVGElement).style.length).toBe(1)
  })

  it("writes no style attribute when no style is given", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} />)
    expect(svgOf(container).hasAttribute("style")).toBe(false)
  })
})

describe("HugeiconsIcon attributes passed through", () => {
  it("passes aria-hidden, aria-label, role and focusable", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} aria-hidden="true" aria-label="Home" role="img" focusable="false" />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({
      "aria-hidden": "true",
      "aria-label": "Home",
      role: "img",
      focusable: "false"
    })
  })

  it("writes focusable false as the text false", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} focusable={false} />)
    expect(svgOf(container).getAttribute("focusable")).toBe("false")
  })

  it("writes boolean aria and data values as text", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} aria-hidden={true} aria-busy={false} data-active={true} data-off={false} />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({
      "aria-hidden": "true",
      "aria-busy": "false",
      "data-active": "true",
      "data-off": "false"
    })
  })

  it("passes data attributes, id and tabIndex", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} data-slot="icon" data-count={3} id="mark" tabIndex={-1} />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({
      "data-slot": "icon",
      "data-count": "3",
      id: "mark",
      tabindex: "-1"
    })
  })

  it("turns SVG presentation props into hyphenated attributes on the svg", () => {
    const { container } = render(
      <HugeiconsIcon
        icon={twoPaths}
        strokeLinecap="square"
        strokeLinejoin="bevel"
        strokeOpacity={0.5}
        fillRule="evenodd"
        clipRule="nonzero"
        pointerEvents="none"
      />
    )
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({
      "stroke-linecap": "square",
      "stroke-linejoin": "bevel",
      "stroke-opacity": "0.5",
      "fill-rule": "evenodd",
      "clip-rule": "nonzero",
      "pointer-events": "none"
    })
  })

  it("lets a passed fill, viewBox, width and height replace the defaults", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} size={16} fill="red" viewBox="0 0 48 48" width={32} height="2em" />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({ fill: "red", viewBox: "0 0 48 48", width: "32", height: "2em" })
  })

  it("leaves out props that are undefined, null or false", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} {...({ id: undefined, title: undefined, "data-x": null } as object)} />)
    expect(svgOf(container).hasAttribute("id")).toBe(false)
    expect(svgOf(container).hasAttribute("title")).toBe(false)
    expect(svgOf(container).hasAttribute("data-x")).toBe(false)
  })
})

describe("HugeiconsIcon stroke width", () => {
  it("writes no stroke attributes on the svg when strokeWidth is not given", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} />)
    expect(svgOf(container).hasAttribute("stroke-width")).toBe(false)
    expect(svgOf(container).hasAttribute("stroke")).toBe(false)
  })

  it("writes strokeWidth and stroke on the svg and on every icon element", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} strokeWidth={2} />)
    const shape = shapeOf(svgOf(container))
    expect(shape.attributes).toMatchObject({ "stroke-width": "2", stroke: "currentColor" })
    for (const child of shape.children) expect(child.attributes).toMatchObject({ "stroke-width": "2", stroke: "currentColor" })
  })

  it("scales strokeWidth with absoluteStrokeWidth", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} size={16} strokeWidth={1.5} absoluteStrokeWidth />)
    expect(svgOf(container).getAttribute("stroke-width")).toBe("2.25")
    expect(svgOf(container).children[0]?.getAttribute("stroke-width")).toBe("2.25")
  })

  it("writes strokeWidth zero", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} strokeWidth={0} />)
    expect(svgOf(container).getAttribute("stroke-width")).toBe("0")
  })

  it("writes stroke on a filled icon element too", () => {
    const { container } = render(<HugeiconsIcon icon={filled} strokeWidth={1} />)
    expect(svgOf(container).children[0]?.getAttribute("stroke")).toBe("currentColor")
  })
})

describe("HugeiconsIcon colors", () => {
  it("sets color on the svg", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} color="tomato" />)
    expect(svgOf(container).getAttribute("color")).toBe("tomato")
  })

  it("prefers primaryColor over color", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} color="tomato" primaryColor="navy" />)
    expect(svgOf(container).getAttribute("color")).toBe("navy")
  })

  it("colors the strokes of a stroke icon with secondaryColor", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} primaryColor="navy" secondaryColor="gold" />)
    const [secondary, primary] = shapeOf(svgOf(container)).children
    expect(primary?.attributes.stroke).toBe("navy")
    expect(secondary?.attributes.stroke).toBe("gold")
  })

  it("colors the fills of a filled icon with secondaryColor", () => {
    const { container } = render(<HugeiconsIcon icon={filled} color="teal" secondaryColor="gold" />)
    const [secondary, primary] = shapeOf(svgOf(container)).children
    expect(primary?.attributes.fill).toBe("teal")
    expect(secondary?.attributes.fill).toBe("gold")
  })

  it("keeps the opacity of a secondary element, and drops it with disableSecondaryOpacity", () => {
    const kept = render(<HugeiconsIcon icon={twoPaths} />)
    expect(svgOf(kept.container).children[0]?.getAttribute("opacity")).toBe("0.4")
    cleanup()
    const dropped = render(<HugeiconsIcon icon={twoPaths} disableSecondaryOpacity />)
    expect(svgOf(dropped.container).children[0]?.hasAttribute("opacity")).toBe(false)
  })
})

describe("HugeiconsIcon altIcon", () => {
  it("shows altIcon when showAlt is true", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} altIcon={filled} showAlt />)
    expect(svgOf(container).children[0]?.getAttribute("fill")).toBe("currentColor")
  })

  it("shows icon when showAlt is false", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} altIcon={filled} />)
    expect(svgOf(container).children[0]?.getAttribute("stroke")).toBe("currentColor")
  })

  it("shows icon when showAlt is true and there is no altIcon", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} showAlt />)
    expect(svgOf(container).children[0]?.getAttribute("stroke")).toBe("currentColor")
  })
})

describe("HugeiconsIcon with icons of @hugeicons/core-free-icons", () => {
  it.each([
    ["Home01Icon", Home01Icon],
    ["Alert01Icon", Alert01Icon],
    ["AccessIcon", AccessIcon],
    ["AirpodIcon", AirpodIcon],
    ["AngelIcon", AngelIcon],
    ["ArchiveXIcon", ArchiveXIcon],
    ["ArrowBigRightDashIcon", ArrowBigRightDashIcon],
    ["BaseballBatIcon", BaseballBatIcon]
  ])("renders %s with one child per icon element", (_name, icon) => {
    const { container } = render(<HugeiconsIcon icon={icon} size={20} />)
    expect(svgOf(container).children.length).toBe(icon.length)
    expect(svgOf(container).querySelectorAll("[key]").length).toBe(0)
  })

  it("renders the secondary path of a two-tone icon first with its opacity", () => {
    const { container } = render(<HugeiconsIcon icon={ArrowBigRightDashIcon} />)
    const children = shapeOf(svgOf(container)).children
    expect(children.map((child) => child.attributes.opacity)).toEqual(["0.4", undefined])
  })

  it("renders the fill rule of an icon as fill-rule and clip-rule", () => {
    const { container } = render(<HugeiconsIcon icon={ArchiveXIcon} />)
    const hasRules = shapeOf(svgOf(container)).children.some(
      (child) => child.attributes["fill-rule"] !== undefined && child.attributes["clip-rule"] !== undefined
    )
    expect(hasRules).toBe(true)
  })
})

describe("HugeiconsIcon over time", () => {
  it("shows new attributes and a new icon when its props change, and removes what is gone", () => {
    const { container, rerender } = render(<HugeiconsIcon icon={twoPaths} size={16} className="a" data-slot="x" />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({ width: "16", class: "a", "data-slot": "x" })
    rerender(<HugeiconsIcon icon={filled} size={32} className="b" />)
    const shape = shapeOf(svgOf(container))
    expect(shape.attributes).toMatchObject({ width: "32", class: "b" })
    expect(shape.attributes["data-slot"]).toBeUndefined()
    expect(shape.children[0]?.attributes.fill).toBe("currentColor")
    expect(shape.children[0]?.attributes.stroke).toBeUndefined()
  })

  it("removes the stroke width when strokeWidth goes away", () => {
    const { container, rerender } = render(<HugeiconsIcon icon={twoPaths} strokeWidth={2} />)
    expect(svgOf(container).getAttribute("stroke-width")).toBe("2")
    rerender(<HugeiconsIcon icon={twoPaths} />)
    expect(svgOf(container).hasAttribute("stroke-width")).toBe(false)
    expect(svgOf(container).children[0]?.getAttribute("stroke-width")).toBe("1.5")
  })

  it("replaces the style when it changes", () => {
    const { container, rerender } = render(<HugeiconsIcon icon={twoPaths} style={{ color: "red", margin: 4 }} />)
    rerender(<HugeiconsIcon icon={twoPaths} style={{ color: "blue" }} />)
    const style = (svgOf(container) as SVGElement).style
    expect(style.color).toBe("blue")
    expect(style.margin).toBe("")
  })

  it("renders several icons side by side", () => {
    const { container } = render(
      <div>
        <HugeiconsIcon icon={Home01Icon} size={12} />
        <HugeiconsIcon icon={Alert01Icon} size={14} />
      </div>
    )
    expect(Array.from(container.querySelectorAll("svg")).map((svg) => svg.getAttribute("width"))).toEqual(["12", "14"])
  })

  it("removes the svg when it unmounts", () => {
    const { container, unmount } = render(<HugeiconsIcon icon={twoPaths} />)
    unmount()
    expect(container.querySelector("svg")).toBeNull()
  })
})

describe("HugeiconsIcon with unusual values", () => {
  it("writes NaN as text, from a size that is not a number with absoluteStrokeWidth", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} size="2em" strokeWidth={1} absoluteStrokeWidth />)
    expect(svgOf(container).getAttribute("stroke-width")).toBe("NaN")
    expect(svgOf(container).children[0]?.getAttribute("stroke-width")).toBe("NaN")
  })

  it("writes NaN as text on a data attribute", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} {...({ "data-nan": Number.NaN } as object)} />)
    expect(svgOf(container).getAttribute("data-nan")).toBe("NaN")
  })

  it("writes objects, arrays and bigints as their text", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} {...({ "data-o": { a: 1 }, "data-a": [1, 2], "data-b": BigInt(10) } as object)} />)
    expect(shapeOf(svgOf(container)).attributes).toMatchObject({ "data-o": "[object Object]", "data-a": "1,2", "data-b": "10" })
  })

  it("writes cssFloat as float", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} style={{ cssFloat: "left" } as never} />)
    expect((svgOf(container) as SVGElement).style.getPropertyValue("float")).toBe("left")
  })

  it("ignores a style value with !important", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} style={{ color: "red !important", top: 1 } as never} />)
    expect((svgOf(container) as SVGElement).style.getPropertyValue("color")).toBe("")
    expect((svgOf(container) as SVGElement).style.getPropertyValue("top")).toBe("1px")
  })

  it("writes htmlFor as for", () => {
    const { container } = render(<HugeiconsIcon icon={twoPaths} {...({ htmlFor: "x" } as object)} />)
    expect(svgOf(container).getAttribute("for")).toBe("x")
    expect(svgOf(container).hasAttribute("htmlFor")).toBe(false)
  })

  it("writes the hidden attribute for hidden strings", () => {
    const until = render(<HugeiconsIcon icon={twoPaths} {...({ hidden: "until-found" } as object)} />)
    expect(svgOf(until.container).getAttribute("hidden")).toBe("")
    cleanup()
    const other = render(<HugeiconsIcon icon={twoPaths} {...({ hidden: "yes" } as object)} />)
    expect(svgOf(other.container).getAttribute("hidden")).toBe("")
  })
})

describe("HugeiconsIcon ref and event handlers", () => {
  it("gives the svg to an object ref, and null when it unmounts", () => {
    const ref: { current: SVGSVGElement | null } = { current: null }
    const { container, unmount } = render(<HugeiconsIcon icon={twoPaths} ref={ref} />)
    expect(ref.current).toBe(svgOf(container))
    unmount()
    expect(ref.current).toBeNull()
  })

  it("gives the svg to a function ref, and null when it unmounts", () => {
    const seen: Array<Element | null> = []
    const { container, unmount } = render(<HugeiconsIcon icon={twoPaths} ref={(node: SVGSVGElement | null) => void seen.push(node)} />)
    expect(seen).toEqual([svgOf(container)])
    unmount()
    expect(seen).toEqual([expect.anything(), null])
  })

  it("calls onClick once for a click on the svg", () => {
    let calls = 0
    const { container } = render(<HugeiconsIcon icon={twoPaths} onClick={() => void (calls += 1)} />)
    svgOf(container).dispatchEvent(new MouseEvent("click", { bubbles: true }))
    expect(calls).toBe(1)
  })

  it("calls onClick for a click on an icon element inside the svg", () => {
    let calls = 0
    const { container } = render(<HugeiconsIcon icon={twoPaths} onClick={() => void (calls += 1)} />)
    svgOf(container).children[0]?.dispatchEvent(new MouseEvent("click", { bubbles: true }))
    expect(calls).toBe(1)
  })

  it("calls onKeyDown and onPointerDown handlers", () => {
    const seen: Array<string> = []
    const { container } = render(
      <HugeiconsIcon icon={twoPaths} tabIndex={0} onKeyDown={() => void seen.push("key")} onPointerDown={() => void seen.push("pointer")} />
    )
    svgOf(container).dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true }))
    svgOf(container).dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }))
    expect(seen).toEqual(["key", "pointer"])
  })
})
