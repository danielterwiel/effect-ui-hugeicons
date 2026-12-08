import { Home01Icon } from "@hugeicons/core-free-icons"
import { Effect, Schema, Scope } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"
import { HugeiconsIcon } from "../src/index.ts"

const Icon = Html.component({
  name: "Icon",
  model: Schema.Null,
  message: UiSchema.TaggedEnum({ Never: {} })
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) => HugeiconsIcon(h, { icon: Home01Icon, size: 16 })
})

const root = document.getElementById("root")
if (root !== null) {
  const scope = Effect.runSync(Scope.make())
  void Effect.runPromise(BrowserHost.mountEffect(Icon, {}, root, { head: false }).pipe(Scope.provide(scope)))
}
