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
