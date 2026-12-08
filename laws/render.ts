import { Schema } from "effect"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { cleanup, render } from "effect-ui-harness"
import { HugeiconsIcon, type HugeiconsIconProps } from "../src/index.ts"

const Host = Html.component({
  name: "Host",
  props: Schema.Struct({ icon: Schema.Any, rest: Schema.Any }),
  model: Schema.Null,
  message: UiSchema.TaggedEnum({ Never: {} })
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => HugeiconsIcon(h, { icon: h.props.icon, ...(h.props.rest as object) } as HugeiconsIconProps)
})

export const renderSvg = (icon: HugeiconsIconProps["icon"], rest: object): Element => {
  const { container } = render(Host, { props: { icon, rest } })
  const svg = container.querySelector("svg")
  if (svg === null) throw new Error("no svg")
  return svg
}

export const dispose = cleanup
