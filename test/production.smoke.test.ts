import { mountProduction } from "effect-ui-harness/production.ts"
import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { describe, expect, it } from "vitest"
import { HugeiconsIcon, type IconSvgElement } from "../src/index.ts"

const icon: IconSvgElement = [["path", { d: "M0 0L1 1", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }]]

const Message = UiSchema.TaggedEnum({ ClickedGrow: {} })

const Growing = Html.component({
  name: "Growing",
  model: Schema.Struct({ size: Schema.Number }),
  message: Message
}).make({
  init: () => ({ size: 16 }),
  update: { ClickedGrow: ($) => $.evolve({ size: (size) => size + 8 }) },
  view: (h, model) =>
    h.div.children(
      h.button.attr("type", "button").on("click", Message.ClickedGrow()).children("grow"),
      HugeiconsIcon(h, { icon, size: model.size, "aria-hidden": "true" })
    )
})

describe("HugeiconsIcon with the scheduling a page gets", () => {
  it("shows the new size one microtask after a click", async () => {
    const mounted = await mountProduction(Growing, {})
    expect(mounted.container.querySelector("svg")?.getAttribute("width")).toBe("16")
    mounted.container.querySelector<HTMLElement>("button")?.click()
    expect(mounted.container.querySelector("svg")?.getAttribute("width")).toBe("16")
    await Promise.resolve()
    expect(mounted.container.querySelector("svg")?.getAttribute("width")).toBe("24")
    expect(mounted.container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true")
    expect(mounted.container.querySelector("path")?.getAttribute("stroke-linecap")).toBe("round")
    await mounted.unmount()
  })
})
