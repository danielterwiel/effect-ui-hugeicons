import { Effect, Schema, Scope } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"
import { HugeiconsIcon, type HugeiconsIconProps } from "../src/index.ts"
import { darkColors, gallery, lightColors, pageCss, rows } from "./shared.ts"

const Message = UiSchema.TaggedEnum({ ClickedToggle: {} })

const Demo = Html.component({
  name: "Demo",
  model: Schema.Struct({ dark: Schema.Boolean }),
  message: Message
}).make({
  init: () => ({ dark: false }),
  update: { ClickedToggle: ($) => $.evolve({ dark: (dark) => !dark }) },
  view: (h, model) =>
    h.div
      .class("demo")
      .attr("data-testid", "demo")
      .style(model.dark ? darkColors : lightColors)
      .children(
        h.el("style").children(h.text(pageCss)),
        h.button.attr("data-testid", "toggle").attr("type", "button").on("click", Message.ClickedToggle()).children(model.dark ? "light" : "dark"),
        rows.map((row) =>
          h.div.key(row.label).class("row").children(
            h.el("b").children(row.label),
            gallery.map((entry) => HugeiconsIcon(h, { icon: entry.icon, ...(row.props as object) } as HugeiconsIconProps))
          )
        )
      )
})

export const mount = async (root: HTMLElement): Promise<void> => {
  const scope = Effect.runSync(Scope.make())
  await Effect.runPromise(BrowserHost.mountEffect(Demo, {}, root, { head: false }).pipe(Scope.provide(scope)))
}
