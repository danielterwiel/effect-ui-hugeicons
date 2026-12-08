import { HugeiconsIcon } from "@hugeicons/react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import { type Grid, iconOf, namesOf, propsOf } from "./cases.ts"
import type { Subjects } from "./kit/types.ts"

const GridView = ({ grid }: { readonly grid: Grid }) => (
  <div data-testid="grid">
    {namesOf(grid).map((name) => (
      <span key={name} data-icon={name}>
        <HugeiconsIcon icon={iconOf(name)} {...propsOf(grid.variant)} />
      </span>
    ))}
  </div>
)

export const subjects: Subjects = {
  clickable: ({ root, callback }) => {
    const reactRoot = createRoot(root)
    const ref = { current: null as SVGSVGElement | null }
    flushSync(() => {
      reactRoot.render(
        <HugeiconsIcon icon={iconOf("Home01Icon")} size={32} tabIndex={0} ref={ref} onClick={callback("onClick")} onKeyDown={callback("onKeyDown")} />
      )
    })
    return { commands: { hasRef: () => ref.current === root.querySelector("svg") }, unmount: () => reactRoot.unmount() }
  },
  icons: ({ root, params }) => {
    let grid = params as unknown as Grid
    const reactRoot = createRoot(root)
    const show = () =>
      flushSync(() => {
        reactRoot.render(<GridView grid={grid} />)
      })
    show()
    return {
      commands: {
        setVariant: (variant) => {
          grid = { ...grid, variant: String(variant) }
          show()
          return "set"
        },
        markup: () => root.innerHTML
      },
      unmount: () => reactRoot.unmount()
    }
  }
}
