import { Effect, Exit, Schema, Scope } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"
import { HugeiconsIcon } from "../src/index.ts"
import { type Grid, iconOf, namesOf, propsOf } from "./cases.ts"
import type { Subjects } from "./kit/types.ts"

const GridView = Html.component({
  name: "GridView",
  props: Schema.Struct({
    from: Schema.Number,
    to: Schema.Number,
    variant: Schema.String,
    subset: Schema.optional(Schema.Literal("features"))
  }),
  model: Schema.Null,
  message: UiSchema.TaggedEnum({ Never: {} })
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => {
    const grid = h.props as Grid
    return h.div.attr("data-testid", "grid").children(
      namesOf(grid).map((name) =>
        h.span.key(name).attr("data-icon", name).children(HugeiconsIcon(h, { icon: iconOf(name), ...propsOf(grid.variant) }))
      )
    )
  }
})

const Clickable = (callback: (name: string) => (...args: ReadonlyArray<unknown>) => void, ref: { current: SVGSVGElement | null }) => {
  const onClick = callback("onClick")
  const onKeyDown = callback("onKeyDown")
  return Html.component({
    name: "Clickable",
    model: Schema.Null,
    message: UiSchema.TaggedEnum({ Never: {} })
  }).make({
    init: () => null,
    update: ($) => $.model,
    view: (h) =>
      HugeiconsIcon(h, {
        icon: iconOf("Home01Icon"),
        size: 32,
        tabIndex: 0,
        ref,
        onClick: (payload) => {
          onClick(payload)
          return undefined
        },
        onKeyDown: (payload) => {
          onKeyDown(payload)
          return undefined
        }
      })
  })
}

export const subjects: Subjects = {
  clickable: async ({ root, callback }) => {
    const scope = Effect.runSync(Scope.make())
    const ref = { current: null as SVGSVGElement | null }
    await Effect.runPromise(BrowserHost.mountEffect(Clickable(callback, ref), {}, root, { head: false }).pipe(Scope.provide(scope)))
    return { commands: { hasRef: () => ref.current === root.querySelector("svg") }, unmount: () => Effect.runPromise(Scope.close(scope, Exit.void)) }
  },
  icons: async ({ root, params }) => {
    let grid = params as unknown as Grid
    const scope = Effect.runSync(Scope.make())
    const mounted = await Effect.runPromise(BrowserHost.mountEffect(GridView, grid, root, { head: false }).pipe(Scope.provide(scope)))
    return {
      commands: {
        setVariant: (variant) => {
          grid = { ...grid, variant: String(variant) }
          mounted.setProps(grid)
          return "set"
        },
        markup: () => root.innerHTML
      },
      unmount: () => Effect.runPromise(Scope.close(scope, Exit.void))
    }
  }
}
