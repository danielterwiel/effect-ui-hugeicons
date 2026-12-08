import { Effect, Schema, Scope } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"
import type { BenchCases } from "../scripts/bench/types.ts"
import { HugeiconsIcon } from "../src/index.ts"
import { extras, first, thousand } from "./shared.ts"

const List = Html.component({
  name: "List",
  props: Schema.Struct({ size: Schema.Number, withProps: Schema.Boolean }),
  model: Schema.Null,
  message: UiSchema.TaggedEnum({ Never: {} })
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    h.div.children(
      thousand.map((icon, index) =>
        HugeiconsIcon(
          h,
          h.props.withProps
            ? { icon, ...extras(index), size: extras(index).size + h.props.size }
            : { icon, size: h.props.size }
        )
      )
    )
})

const One = Html.component({
  name: "One",
  model: Schema.Null,
  message: UiSchema.TaggedEnum({ Never: {} })
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => HugeiconsIcon(h, { icon: first, size: 16 })
})

const mountList = async (root: HTMLElement, props: { readonly size: number; readonly withProps: boolean }) => {
  const scope = Effect.runSync(Scope.make())
  return Effect.runPromise(BrowserHost.mountEffect(List, props, root, { head: false }).pipe(Scope.provide(scope)))
}

const nextMicrotask = (): Promise<void> => Promise.resolve()

export const cases: BenchCases = {
  "first mount": async (root) => {
    const scope = Effect.runSync(Scope.make())
    await Effect.runPromise(BrowserHost.mountEffect(One, {}, root, { head: false }).pipe(Scope.provide(scope)))
  },
  "mount 1,000 icons": async (root) => {
    await mountList(root, { size: 24, withProps: false })
    await nextMicrotask()
    if (root.querySelectorAll("svg").length !== 1000) throw new Error("not 1,000 icons")
  },
  "mount 1,000 icons with props": async (root) => {
    await mountList(root, { size: 0, withProps: true })
    await nextMicrotask()
    if (root.querySelectorAll("svg").length !== 1000) throw new Error("not 1,000 icons")
  },
  "update 1,000 icons": async (root) => {
    const mounted = await mountList(root, { size: 10, withProps: false })
    for (let size = 11; size <= 20; size += 1) {
      mounted.setProps({ size, withProps: false })
      await nextMicrotask()
      if (root.querySelector("svg")?.getAttribute("width") !== String(size)) throw new Error(`size ${size} not shown`)
    }
  }
}
